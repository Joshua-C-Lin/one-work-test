import { computed, onMounted, reactive, ref, watch } from 'vue'
import { message, Modal } from 'ant-design-vue'
import type { BuffetMetaResponse } from '@/types/buffetApi'
import type { BentoCatalogResponse } from '@/types/bentoApi'
import { bentoQuantityKey } from '@/types/bentoApi'
import type { ApiOrderResponse } from '@/api/mealApi'
import { mealService } from '@/services/mealService'
import { mealModalWidth } from '@/configs/mealModal.config'

function filterKey(week: string, location: string) {
  return `${week}::${location}`
}

function collectQuantityKeys(catalog: BentoCatalogResponse): string[] {
  const keys: string[] = []
  for (const day of catalog.weekDays ?? []) {
    if (day.status !== 'open' || !day.meals) continue
    for (const slot of day.meals) {
      if (!slot.orderable) continue
      for (const k of slot.itemKeys) {
        keys.push(bentoQuantityKey(slot.id, k))
      }
    }
  }
  return keys
}

function totalFromQuantities(
  catalog: BentoCatalogResponse,
  quantities: Record<string, number>,
): number {
  const menuByKey = Object.fromEntries(catalog.menu.map((m) => [m.key, m]))
  let sum = 0
  for (const [key, q] of Object.entries(quantities)) {
    const n = Number(q) || 0
    if (n <= 0) continue
    const sep = key.indexOf('::')
    if (sep === -1) continue
    const itemKey = key.slice(sep + 2)
    const item = menuByKey[itemKey]
    if (item) sum += item.price * n
  }
  return sum
}

/** 後端是否已有「此週次 + 此地點」便當訂單 */
function scheduleHasBentoOrder(data: BentoCatalogResponse): boolean {
  if (data.orderId) return true
  const s = data.savedQuantities ?? {}
  return Object.values(s).some((v) => Number(v) > 0)
}

type BentoDraft = {
  quantities: Record<string, number>
  contactPhone: string
  remark: string
}

/** 便當頁：週曆 GET /api/bento/catalog（含已存訂單）；篩選 GET /api/buffet/meta。须按「搜尋」載入。 */
export function useBentoReservation() {
  const submitting = ref(false)
  const loading = ref(false)
  const metaLoaded = ref(false)

  const buffetMeta = ref<BuffetMetaResponse | null>(null)
  const location = ref('')
  const week = ref('')
  const catalog = ref<BentoCatalogResponse | null>(null)
  const catalogLoaded = ref(false)
  const hasExistingOrder = ref(false)

  const quantities = reactive<Record<string, number>>({})
  const contactPhone = ref('')
  const remark = ref('')

  const draftByFilterKey = new Map<string, BentoDraft>()

  let catalogFetchSeq = 0

  function resetQuantitiesForCatalog(data: BentoCatalogResponse) {
    for (const k of Object.keys(quantities)) {
      delete quantities[k]
    }
    for (const key of collectQuantityKeys(data)) {
      quantities[key] = 0
    }
  }

  function mergeDraftIntoQuantities(
    data: BentoCatalogResponse,
    draft: Record<string, number>,
  ) {
    for (const key of collectQuantityKeys(data)) {
      if (Object.prototype.hasOwnProperty.call(draft, key)) {
        quantities[key] = Math.max(0, Number(draft[key]) || 0)
      }
    }
  }

  function applySavedOrderFromApi(data: BentoCatalogResponse) {
    const saved = data.savedQuantities ?? {}
    for (const key of collectQuantityKeys(data)) {
      if (Object.prototype.hasOwnProperty.call(saved, key)) {
        quantities[key] = Math.max(0, Number(saved[key]) || 0)
      }
    }
    contactPhone.value = data.savedContactPhone ?? ''
    remark.value = data.savedRemark ?? ''
    hasExistingOrder.value = scheduleHasBentoOrder(data)
  }

  async function fetchCatalogFromApi(): Promise<BentoCatalogResponse | null> {
    const w = week.value
    const loc = location.value
    const seq = ++catalogFetchSeq
    let data: BentoCatalogResponse
    try {
      data = await mealService.fetchBentoCatalog(w, loc)
    } catch (e) {
      if (seq !== catalogFetchSeq) return null
      throw e
    }
    if (seq !== catalogFetchSeq) return null
    if (week.value !== w || location.value !== loc) return null

    catalog.value = data
    resetQuantitiesForCatalog(data)
    applySavedOrderFromApi(data)

    const key = filterKey(w, loc)
    if (!hasExistingOrder.value) {
      const draft = draftByFilterKey.get(key)
      if (draft) {
        mergeDraftIntoQuantities(data, draft.quantities)
        if (draft.contactPhone) contactPhone.value = draft.contactPhone
        if (draft.remark != null) remark.value = draft.remark
      }
    }

    catalogLoaded.value = true
    return data
  }

  const totalQty = computed(() =>
    Object.values(quantities).reduce((a, b) => a + (Number(b) || 0), 0),
  )

  const totalPrice = computed(() => {
    const c = catalog.value
    if (!c) return 0
    return totalFromQuantities(c, quantities)
  })

  const submitButtonLabel = computed(() =>
    hasExistingOrder.value ? '修改報餐' : '送出報餐',
  )

  const showUnsavedOnlyHint = computed(
    () =>
      catalogLoaded.value &&
      !hasExistingOrder.value &&
      totalQty.value > 0,
  )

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
        '無法連線後端載入資料，請確認 backend 已啟動（預設 http://127.0.0.1:3001）',
      )
      metaLoaded.value = false
    }
  })

  watch([week, location], ([,], [oldWeek, oldLoc]) => {
    if (!metaLoaded.value) return
    if (
      oldWeek != null &&
      oldLoc != null &&
      String(oldWeek) !== '' &&
      String(oldLoc) !== ''
    ) {
      draftByFilterKey.set(filterKey(String(oldWeek), String(oldLoc)), {
        quantities: { ...quantities },
        contactPhone: contactPhone.value,
        remark: remark.value,
      })
    }
    catalog.value = null
    catalogLoaded.value = false
    hasExistingOrder.value = false
    for (const k of Object.keys(quantities)) {
      delete quantities[k]
    }
  })

  async function search() {
    loading.value = true
    try {
      const data = await fetchCatalogFromApi()
      if (data != null) {
        message.success(
          `已載入便當週曆（週次「${week.value}」，資料來源：後端）`,
        )
      }
    } catch (e) {
      console.error(e)
      message.error('菜單載入失敗，請檢查後端或網路')
    } finally {
      loading.value = false
    }
  }

  async function submit() {
    if (!catalog.value || !buffetMeta.value) return

    if (!catalogLoaded.value) {
      Modal.warning({
        title: '請先搜尋週曆',
        content: '請選擇用餐地點與週次後按「搜尋」載入便當菜單，再填寫份數並送出。',
      })
      return
    }

    if (totalQty.value <= 0) {
      Modal.warning({
        title: '請選擇份數',
        content: '至少一項品項份數大於 0 才能送出報餐。',
      })
      return
    }

    const phone = contactPhone.value.trim()
    if (!phone) {
      Modal.warning({
        title: '請填寫聯絡方式',
        content: '請輸入分機或聯絡電話，以便取餐聯繫。',
      })
      return
    }

    submitting.value = true
    const qtyPayload: Record<string, number> = {}
    for (const [k, v] of Object.entries(quantities)) {
      const n = Number(v) || 0
      if (n > 0) qtyPayload[k] = n
    }

    const submitWeek = week.value
    const submitLocation = location.value

    const submittedTotal = totalPrice.value

    const payload = {
      location: submitLocation,
      week: submitWeek,
      supplierName: catalog.value.supplierName,
      quantities: qtyPayload,
      contactPhone: phone,
      remark: remark.value.trim(),
      totalPrice: submittedTotal,
    }

    try {
      const server = await mealService.submitBentoOrder(payload)
      draftByFilterKey.delete(filterKey(submitWeek, submitLocation))

      await fetchCatalogFromApi()

      /** GET 與 POST 同步延遲時，以 POST 回傳的 quantities 回填（與自助餐邏輯一致） */
      const rec = server.received as { quantities?: Record<string, number> }
      const q = rec?.quantities
      const c = catalog.value
      if (c && q && typeof q === 'object') {
        for (const key of collectQuantityKeys(c)) {
          if (Object.prototype.hasOwnProperty.call(q, key)) {
            quantities[key] = Math.max(0, Number(q[key]) || 0)
          }
        }
      }

      const cr = (server as ApiOrderResponse).created
      const title = cr === false ? '修改已儲存' : '報餐成功'

      Modal.success({
        title,
        width: mealModalWidth.md,
        content: `訂單編號：${server.orderId}，預估金額 ${submittedTotal} 元。`,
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
    submitting,
    buffetMeta,
    location,
    week,
    catalog,
    catalogLoaded,
    hasExistingOrder,
    quantities,
    contactPhone,
    remark,
    totalQty,
    totalPrice,
    submitButtonLabel,
    showUnsavedOnlyHint,
    search,
    submit,
  }
}
