import { computed, h, onMounted, reactive, ref, watch } from 'vue'
import { message, Modal } from 'ant-design-vue'
import { buffetTypeLineFromMeta } from '@/utils/buffetMetaDisplay'
import type { BuffetDayBlock } from '@/types/meal'
import type { BuffetMetaResponse, BuffetScheduleResponse } from '@/types/buffetApi'
import type { ApiOrderResponse } from '@/api/mealApi'
import { mealService } from '@/services/mealService'
import { buildBuffetSuccessCardsFromOrder } from '@/utils/buffetSuccessCards'
import { flattenLeaves } from '@/utils/object'
import { mealModalWidth } from '@/configs/mealModal.config'

/** 把可訂餐的 slot id 全部掃出來 */
function collectOrderableSlotIds(days: BuffetDayBlock[]): string[] {
  const ids: string[] = []
  for (const d of days) {
    if (!d.meals) continue
    for (const m of d.meals) {
      if (m.orderable) ids.push(m.id)
    }
  }
  return ids
}

function filterKey(week: string, location: string) {
  return `${week}::${location}`
}

/**
 * 後端是否已有「此週次 + 此地點」的自助餐訂單（唯一依據：GET 回應）。
 * 有 orderId，或 savedQuantities 任一格 &gt; 0。
 */
function scheduleHasSavedOrder(data: BuffetScheduleResponse): boolean {
  if (data.orderId) return true
  const s = data.savedQuantities ?? {}
  return Object.values(s).some((v) => Number(v) > 0)
}

/**
 * 切換週次／地點時保留未送出的份數（僅前端草稿，與後端訂單無關）。
 */
function mergeDraftIntoQuantities(
  days: BuffetDayBlock[],
  draft: Record<string, number>,
  target: Record<string, number>,
) {
  for (const d of days) {
    if (!d.meals) continue
    for (const slot of d.meals) {
      if (!slot.orderable) continue
      if (slot.editable === false) continue
      const id = slot.id
      if (Object.prototype.hasOwnProperty.call(draft, id)) {
        target[id] = draft[id] ?? 0
      }
    }
  }
}

/** 送單成功後以 POST 回傳的 quantities 回填（GET 與畫面同步延遲時避免全 0） */
function applyServerQuantitiesToForm(
  server: ApiOrderResponse,
  days: BuffetDayBlock[],
  target: Record<string, number>,
) {
  const rec = server.received as { quantities?: Record<string, number> }
  const q = rec?.quantities
  if (!q || typeof q !== 'object') return
  for (const id of collectOrderableSlotIds(days)) {
    if (Object.prototype.hasOwnProperty.call(q, id)) {
      target[id] = Math.max(0, Number(q[id]) || 0)
    }
  }
}

/**
 * 自助餐報餐：資料與「是否已有訂單」一律以後端 GET 為準；送單後若 GET 短暫未帶訂單，再以 POST 的 orderId 補上按鈕狀態。
 * 不使用 sessionStorage 疊床架屋，避免與後端狀態脫節。
 */
export function useBuffetReservation() {
  const submitting = ref(false)
  /** 僅在拉取週曆（搜尋或送單後重整）時為 true，不與載入 meta 混用 */
  const loading = ref(false)
  const metaLoaded = ref(false)

  const buffetMeta = ref<BuffetMetaResponse | null>(null)
  const location = ref('')
  const week = ref('')
  const weekDays = ref<BuffetDayBlock[]>([])
  /** 是否已成功載入過目前篩選的週曆（按下「搜尋」後為 true；切換地點／週次後為 false） */
  const scheduleLoaded = ref(false)

  const quantities = reactive<Record<string, number>>({})
  const hasExistingOrder = ref(false)
  const draftByFilterKey = new Map<string, Record<string, number>>()

  /** 篩選週曆請求序號：只採用「最後一次發起」的回應，避免慢請求覆寫已切回的週次／地點狀態（含 hasExistingOrder）。 */
  let scheduleFetchSeq = 0

  function applySavedQuantities(saved: Record<string, number>, days: BuffetDayBlock[]) {
    for (const k of Object.keys(quantities)) {
      delete quantities[k]
    }
    for (const id of collectOrderableSlotIds(days)) {
      const raw = saved[id]
      quantities[id] = Math.max(0, Number(raw) || 0)
    }
  }

  /**
   * 拉週曆。可傳入送單當下的週／地點，避免送單過程中使用者已切換篩選時用錯參數或蓋掉新畫面。
   * 僅當回應對應「目前畫面上的 week + location」且為「目前序號」時才寫入 state。
   * 回傳 `null` 表示本次結果已作廢（較新請求已發出、或篩選已與請求參數不一致），呼叫端勿當成成功載入。
   */
  async function fetchScheduleFromApi(
    weekOverride?: string,
    locationOverride?: string,
  ): Promise<BuffetScheduleResponse | null> {
    const w = weekOverride ?? week.value
    const loc = locationOverride ?? location.value
    const seq = ++scheduleFetchSeq
    let data: BuffetScheduleResponse
    try {
      data = await mealService.fetchBuffetSchedule(w, loc)
    } catch (e) {
      if (seq !== scheduleFetchSeq) {
        return null
      }
      throw e
    }
    if (seq !== scheduleFetchSeq) {
      return null
    }
    if (week.value !== w || location.value !== loc) {
      return null
    }
    weekDays.value = data.weekDays
    scheduleLoaded.value = true
    hasExistingOrder.value = scheduleHasSavedOrder(data)
    applySavedQuantities(data.savedQuantities ?? {}, data.weekDays)
    const key = filterKey(w, loc)
    const draft = draftByFilterKey.get(key)
    /** 已有後端訂單時以伺服器為準，勿再用草稿覆蓋（與便當頁一致） */
    if (draft && !hasExistingOrder.value) {
      mergeDraftIntoQuantities(data.weekDays, draft, quantities)
    }
    return data
  }

  function clearScheduleState() {
    weekDays.value = []
    scheduleLoaded.value = false
    hasExistingOrder.value = false
    for (const k of Object.keys(quantities)) {
      delete quantities[k]
    }
  }

  onMounted(async () => {
    try {
      const meta = await mealService.fetchBuffetMeta()
      buffetMeta.value = meta
      metaLoaded.value = true
      location.value = meta.defaultLocation
      week.value = meta.defaultWeek
    } catch (e) {
      console.error(e)
      message.error(
        '無法連線後端載入自助餐選項，請確認 backend 已啟動（預設 http://127.0.0.1:3001）',
      )
      metaLoaded.value = false
    }
  })

  /**
   * 切換地點／週次時不自動打週曆 API，僅暫存草稿並清空畫面，須再按「搜尋」載入。
   */
  watch([week, location], ([,], [oldWeek, oldLoc]) => {
    if (!metaLoaded.value) return
    if (
      oldWeek != null &&
      oldLoc != null &&
      String(oldWeek) !== '' &&
      String(oldLoc) !== ''
    ) {
      draftByFilterKey.set(filterKey(String(oldWeek), String(oldLoc)), {
        ...quantities,
      })
    }
    clearScheduleState()
  })

  function totalQty(): number {
    return Object.values(quantities).reduce((a, b) => a + b, 0)
  }

  const submitButtonLabel = computed(() =>
    hasExistingOrder.value ? '修改報餐' : '送出報餐',
  )

  const showUnsavedOnlyHint = computed(
    () =>
      scheduleLoaded.value &&
      !hasExistingOrder.value &&
      totalQty() > 0,
  )

  async function search() {
    loading.value = true
    try {
      const data = await fetchScheduleFromApi()
      if (data != null) {
        message.success(
          `已載入週曆（週次「${week.value}」，資料來源：後端）`,
        )
      }
    } catch (e) {
      console.error(e)
      message.error('週曆載入失敗，請檢查後端或網路')
    } finally {
      loading.value = false
    }
  }

  async function submit() {
    if (!scheduleLoaded.value) {
      Modal.warning({
        title: '請先搜尋週曆',
        content: '請選擇用餐地點與週次後按「搜尋」載入週曆，再填寫份數並送出。',
      })
      return
    }

    if (totalQty() <= 0) {
      Modal.warning({
        title: '請選擇份數',
        content: '至少一個餐別份數大於 0 才能送出報餐。',
      })
      return
    }

    submitting.value = true
    const payload = {
      location: location.value,
      week: week.value,
      quantities: { ...quantities },
      scheduleSnapshot: weekDays.value,
    }

    const submitWeek = week.value
    const submitLocation = location.value

    try {
      const server = await mealService.submitBuffetOrder(payload)
      draftByFilterKey.delete(filterKey(submitWeek, submitLocation))

      const modalQuantities = { ...quantities }
      const modalWeekDays = JSON.parse(JSON.stringify(weekDays.value)) as BuffetDayBlock[]

      await fetchScheduleFromApi(submitWeek, submitLocation)
      const stillOnSubmittedFilter =
        week.value === submitWeek && location.value === submitLocation
      if (stillOnSubmittedFilter) {
        applyServerQuantitiesToForm(server, weekDays.value, quantities)
        if (server.orderId) {
          hasExistingOrder.value = true
        }
      }

      const popupOrders = buildBuffetSuccessCardsFromOrder(modalWeekDays, modalQuantities)

      const dummyFlat = flattenLeaves({
        meta: buffetMeta.value,
        activeSchedule: modalWeekDays,
      })
      const formFlat = flattenLeaves({
        location: location.value,
        week: week.value,
        quantities: modalQuantities,
      })

      Modal.success({
        title: server.created === false ? '修改已儲存' : '報餐成功！',
        width: mealModalWidth.md,
        content: () =>
          h('div', { class: 'buffet-success-modal' }, [
            ...popupOrders.map((o) =>
              h('div', { class: 'buffet-success-card', key: o.pickupNo }, [
                h(
                  'div',
                  { class: 'buffet-success-card__no' },
                  `取餐號碼 ${o.pickupNo}`,
                ),
                h(
                  'div',
                  { class: 'buffet-success-card__type' },
                  buffetTypeLineFromMeta(buffetMeta.value, submitLocation),
                ),
                h('div', { class: 'buffet-success-card__dish' }, [
                  o.dishLine,
                  h('span', { class: 'buffet-success-card__qty' }, `×${o.qty}`),
                ]),
                h('div', { class: 'buffet-success-card__time' }, o.timeLine),
              ]),
            ),
            h('p', { class: 'buffet-success-modal__orderid' }, `後端訂單：${server.orderId}`),
            h('details', { class: 'buffet-success-modal__dump' }, [
              h('summary', '送出的資料與後端回應（展開）'),
              h(
                'pre',
                { class: 'buffet-success-modal__pre' },
                JSON.stringify(
                  { submitted: formFlat, serverReceived: server.received, dump: dummyFlat },
                  null,
                  2,
                ),
              ),
            ]),
          ]),
      })
    } catch (e) {
      console.error(e)
      message.error('送單失敗，請確認後端運作中')
    } finally {
      submitting.value = false
    }
  }

  return {
    loading,
    location,
    week,
    weekDays,
    scheduleLoaded,
    quantities,
    submitting,
    search,
    submit,
    buffetMeta,
    hasExistingOrder,
    submitButtonLabel,
    showUnsavedOnlyHint,
  }
}
