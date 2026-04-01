<script setup lang="ts">
/**
 * 便當單一餐別（午餐／晚餐）：可摺疊標題列 + 品項列；色塊對齊設計稿黃／藍。
 */
import { computed, inject, ref, watch } from 'vue'
import type { BentoCatalogMealSlot, BentoCatalogMenuItem } from '@/types/bentoApi'
import { bentoQuantityKey } from '@/types/bentoApi'
import { bentoQuantitiesKey } from '@/injection/bentoOrder'
import BentoItemRow from '@/components/bento/BentoItemRow.vue'

const props = defineProps<{
  slotDef: BentoCatalogMealSlot
  menuByKey: Record<string, BentoCatalogMenuItem>
  /** 設計稿：第一個午餐格預設展開 */
  defaultExpanded?: boolean
}>()

const quantities = inject(bentoQuantitiesKey)
if (!quantities) {
  throw new Error('BentoMealSlotPanel: missing provide(bentoQuantitiesKey)')
}

const expanded = ref(props.defaultExpanded ?? false)

watch(
  () => props.defaultExpanded,
  (v) => {
    if (v === true) expanded.value = true
  },
)

const toneClass = computed(() =>
  props.slotDef.tone === 'lunch' ? 'bento-slot--lunch' : 'bento-slot--dinner',
)

const summaryLine = computed(() => {
  const parts: string[] = []
  let subtotal = 0
  for (const itemKey of props.slotDef.itemKeys) {
    const item = props.menuByKey[itemKey]
    if (!item) continue
    const q = quantities[bentoQuantityKey(props.slotDef.id, itemKey)] ?? 0
    if (q > 0) {
      parts.push(`${item.label} x${q}`)
      subtotal += item.price * q
    }
  }
  return { text: parts.length ? parts.join('，') : '尚未選擇', subtotal }
})
</script>

<template>
  <div class="bento-slot" :class="toneClass">
    <button
      type="button"
      class="bento-slot__head"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      <div class="bento-slot__head-main">
        <span class="bento-slot__label">{{ slotDef.label }}</span>
        <span v-if="slotDef.timeRange" class="bento-slot__time">{{ slotDef.timeRange }}</span>
      </div>
      <div class="bento-slot__head-summary">
        <span class="bento-slot__summary-text">{{ summaryLine.text }}</span>
        <span class="bento-slot__summary-price">${{ summaryLine.subtotal }}</span>
        <span class="bento-slot__chev">{{ expanded ? '▲' : '▼' }}</span>
      </div>
    </button>
    <div v-show="expanded" class="bento-slot__body">
      <template v-if="slotDef.orderable">
        <BentoItemRow
          v-for="itemKey in slotDef.itemKeys"
          :key="itemKey"
          v-model:quantity="quantities[bentoQuantityKey(slotDef.id, itemKey)]"
          :title="menuByKey[itemKey]?.label ?? itemKey"
          :price="menuByKey[itemKey]?.price ?? 0"
          :image-url="menuByKey[itemKey]?.imageUrl"
        />
      </template>
      <div v-else class="bento-slot__muted">
        {{ slotDef.suspendNote ?? '暫停供餐' }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.bento-slot {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #f0f0f0;
  margin-bottom: 10px;
}
.bento-slot--lunch .bento-slot__head {
  background: #fff7e6;
  border-left: 4px solid #faad14;
}
.bento-slot--dinner .bento-slot__head {
  background: #e6f7ff;
  border-left: 4px solid #1890ff;
}
.bento-slot__head {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  padding: 10px 12px;
  text-align: left;
  cursor: pointer;
  border: none;
  font: inherit;
  color: inherit;
}
.bento-slot__head-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.bento-slot__label {
  font-weight: 600;
  font-size: 15px;
}
.bento-slot__time {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
}
.bento-slot__head-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
}
.bento-slot__summary-text {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  max-width: 280px;
  text-align: right;
}
.bento-slot__summary-price {
  font-weight: 600;
  color: #cf1322;
  font-size: 15px;
}
.bento-slot__chev {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  width: 1.25em;
}
.bento-slot__body {
  padding: 4px 14px 12px;
  background: #fff;
}
.bento-slot__muted {
  padding: 12px 0;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
}
</style>
