import { computed, onMounted, reactive, ref, watch } from 'vue'
import { message, Modal } from 'ant-design-vue'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import type { BuffetMetaResponse } from '@/types/buffetApi'
import {
  cloneComboCustomization,
  DEFAULT_COMBO_CUSTOMIZATION,
  formatComboCustomizationSummary,
  type ComboCustomization,
} from '@/types/comboCustomization'
import type { ComboOrderSuccessResponse } from '@/types/comboApi'
import type { ComboGridItem } from '@/types/meal'
import { mealService } from '@/services/mealService'
import { loadComboCatalog } from '@/services/combo.service'

/** 套餐頁：篩選、客製 Modal、報餐成功彈窗；送單 POST /api/combo */
export function useComboReservation() {
  const submitting = ref(false)
  const loading = ref(false)
  const metaLoaded = ref(false)

  const buffetMeta = ref<BuffetMetaResponse | null>(null)
  const location = ref('')
  const mealDate = ref<Dayjs | null>(null)
  const mealSlot = ref('breakfast')
  const pickupTime = ref<Dayjs | null>(null)

  const catalog = ref<{ items: ComboGridItem[] } | null>(null)
  const catalogLoaded = ref(false)
  const contactPhone = ref('')

  const quantities = reactive<Record<string, number>>({})
  /** 各品項客製選項（僅有 customizable 的品項會寫入） */
  const customByItemId = reactive<Record<string, ComboCustomization>>({})

  const customizeModalOpen = ref(false)
  const customizingItemId = ref<string | null>(null)

  const successModalOpen = ref(false)
  const successData = ref<ComboOrderSuccessResponse | null>(null)

  /** 目前篩選組合是否已有後端訂單（搜尋帶回或送出成功後） */
  const comboOrderId = ref<string | null>(null)

  const submitButtonLabel = computed(() =>
    comboOrderId.value ? '修改報餐' : '送出報餐',
  )

  const currentCustomizeItem = computed(() => {
    const id = customizingItemId.value
    const c = catalog.value
    if (!id || !c) return null
    return c.items.find((i) => i.id === id) ?? null
  })

  const initialCustomizationForModal = computed(() => {
    const id = customizingItemId.value
    if (!id) return cloneComboCustomization(DEFAULT_COMBO_CUSTOMIZATION)
    const existing = customByItemId[id]
    if (existing) return cloneComboCustomization(existing)
    return cloneComboCustomization(DEFAULT_COMBO_CUSTOMIZATION)
  })

  watch(customizeModalOpen, (v) => {
    if (!v) customizingItemId.value = null
  })

  watch(successModalOpen, (v) => {
    if (!v) successData.value = null
  })

  function customizationSummary(itemId: string): string {
    const c = customByItemId[itemId]
    if (!c) return ''
    return formatComboCustomizationSummary(c)
  }

  function resetCustomizations() {
    for (const k of Object.keys(customByItemId)) {
      delete customByItemId[k]
    }
  }

  function openCustomize(itemId: string) {
    const item = catalog.value?.items.find((i) => i.id === itemId)
    if (!item?.customizable) return
    const q = Number(quantities[itemId]) || 0
    if (q <= 0) {
      message.info('請先將份數調大於 0，再設定客製選項')
      return
    }
    customizingItemId.value = itemId
    customizeModalOpen.value = true
  }

  function saveCustomizationFromModal(payload: ComboCustomization) {
    const id = customizingItemId.value
    if (!id) return
    customByItemId[id] = cloneComboCustomization(payload)
  }

  const totalQty = computed(() =>
    Object.values(quantities).reduce((a, b) => a + (Number(b) || 0), 0),
  )

  const totalPrice = computed(() => {
    const c = catalog.value
    if (!c?.items?.length) return 0
    let sum = 0
    for (const it of c.items) {
      const q = Number(quantities[it.id]) || 0
      if (q > 0) sum += it.price * q
    }
    return sum
  })

  function resetQuantities() {
    for (const k of Object.keys(quantities)) {
      delete quantities[k]
    }
  }

  function applyCatalogAndSaved(data: {
    items: ComboGridItem[]
    orderId?: string | null
    savedQuantities?: Record<string, number>
    savedContactPhone?: string
    savedCustomizations?: Record<string, ComboCustomization>
  }) {
    resetQuantities()
    resetCustomizations()
    for (const it of data.items) {
      const q = data.savedQuantities?.[it.id]
      quantities[it.id] =
        q != null ? Math.max(0, Math.min(99, Number(q) || 0)) : 0
    }
    /** 有已存訂單才覆寫電話與客製，避免洗掉使用者尚未送出前輸入的分機 */
    if (data.orderId) {
      contactPhone.value = data.savedContactPhone ?? ''
      if (data.savedCustomizations) {
        for (const [id, c] of Object.entries(data.savedCustomizations)) {
          customByItemId[id] = cloneComboCustomization(c)
        }
      }
    }
  }

  onMounted(async () => {
    mealDate.value = dayjs()
    mealSlot.value = 'breakfast'
    pickupTime.value = dayjs().hour(8).minute(15).second(0).millisecond(0)

    try {
      const meta = await mealService.fetchBuffetMeta()
      buffetMeta.value = meta
      metaLoaded.value = true
      location.value = meta.defaultLocation
    } catch (e) {
      console.error(e)
      message.error(
        '無法連線後端載入資料，請確認 backend 已啟動（預設 http://127.0.0.1:3001）',
      )
      metaLoaded.value = false
    }
  })

  watch(
    [location, mealSlot, mealDate, pickupTime],
    () => {
      if (!metaLoaded.value) return
      catalog.value = null
      catalogLoaded.value = false
      comboOrderId.value = null
      resetQuantities()
      resetCustomizations()
    },
  )

  async function search() {
    if (!mealDate.value || !pickupTime.value) {
      message.warning('請選擇用餐日期與取餐時間')
      return
    }
    loading.value = true
    try {
      const data = await loadComboCatalog({
        location: location.value,
        mealDate: mealDate.value.format('YYYY-MM-DD'),
        mealSlot: mealSlot.value,
        pickupTime: pickupTime.value.format('HH:mm'),
      })
      catalog.value = { items: data.items }
      applyCatalogAndSaved(data)
      comboOrderId.value = data.orderId ?? null
      catalogLoaded.value = true
      const d = mealDate.value.format('YYYY/MM/DD')
      if (data.orderId) {
        message.success(`已載入套餐（已帶入訂單 ${data.orderId}）`)
      } else {
        message.success(`已載入套餐（用餐日 ${d}）`)
      }
    } catch (e) {
      console.error(e)
      message.error('套餐載入失敗，請確認後端已啟動')
    } finally {
      loading.value = false
    }
  }

  async function submit() {
    if (!buffetMeta.value) return

    if (!catalogLoaded.value || !catalog.value) {
      Modal.warning({
        title: '請先搜尋套餐',
        content: '請設定用餐地點、日期、時段與取餐時間後按「搜尋」載入套餐，再選擇份數並送出。',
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

    if (totalQty.value <= 0) {
      Modal.warning({
        title: '請選擇份數',
        content: '至少一項品項份數大於 0 才能送出報餐。',
      })
      return
    }

    const c = catalog.value

    submitting.value = true

    try {
      const server = await mealService.submitComboOrder({
        location: location.value,
        mealDate: mealDate.value?.format('YYYY-MM-DD'),
        mealSlot: mealSlot.value,
        pickupTime: pickupTime.value?.format('HH:mm'),
        contactPhone: phone,
        totalPrice: totalPrice.value,
        quantities: { ...quantities },
        items: c.items.map((it) => ({
          id: it.id,
          name: it.name,
          price: it.price,
          qty: Number(quantities[it.id]) || 0,
          customization: customByItemId[it.id] ?? null,
        })),
      })

      successData.value = server
      comboOrderId.value = server.orderId
      successModalOpen.value = true
    } catch (e) {
      console.error(e)
      message.error('送單失敗，請確認後端運作中')
    } finally {
      submitting.value = false
    }
  }

  const deadlineLines = computed(
    () => buffetMeta.value?.deadlineLines ?? [],
  )

  return {
    buffetMeta,
    metaLoaded,
    location,
    mealDate,
    mealSlot,
    pickupTime,
    catalog,
    catalogLoaded,
    quantities,
    submitting,
    loading,
    totalPrice,
    totalQty,
    contactPhone,
    deadlineLines,
    search,
    submit,
    customizeModalOpen,
    currentCustomizeItem,
    initialCustomizationForModal,
    openCustomize,
    saveCustomizationFromModal,
    customizationSummary,
    successModalOpen,
    successData,
    submitButtonLabel,
  }
}
