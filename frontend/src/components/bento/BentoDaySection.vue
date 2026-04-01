<script setup lang="ts">
/**
 * 便當單日區塊：日期列 + 狀態（暫停／尚未公佈／午餐晚餐摺疊格）。
 */
import type { BentoCatalogDay, BentoCatalogMenuItem } from '@/types/bentoApi'
import BentoMealSlotPanel from '@/components/bento/BentoMealSlotPanel.vue'

defineProps<{
  day: BentoCatalogDay
  menuByKey: Record<string, BentoCatalogMenuItem>
  /** 預設展開的餐別 slot id（通常為週二午餐） */
  expandSlotId: string | null
}>()
</script>

<template>
  <section class="bento-day">
    <div class="bento-day__head">
      <span class="bento-day__date">{{ day.date }}</span>
      <span class="bento-day__week">（{{ day.weekday }}）</span>
    </div>

    <div v-if="day.status === 'menu-pending'" class="bento-day__pending">
      尚未公佈菜色
    </div>

    <template v-else-if="day.status === 'suspended'">
      <a-alert type="warning" show-icon :message="day.suspendReason ?? '暫停供餐'" />
    </template>

    <div v-else-if="day.meals?.length" class="bento-day__slots">
      <BentoMealSlotPanel
        v-for="ms in day.meals"
        :key="ms.id"
        :slot-def="ms"
        :menu-by-key="menuByKey"
        :default-expanded="ms.id === expandSlotId"
      />
    </div>
  </section>
</template>

<style scoped>
.bento-day {
  padding-bottom: 8px;
  margin-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}
.bento-day:last-child {
  border-bottom: none;
  margin-bottom: 0;
}
.bento-day__head {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 12px;
}
.bento-day__date {
  margin-right: 6px;
}
.bento-day__pending {
  padding: 16px;
  background: #fafafa;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 14px;
}
.bento-day__slots {
  display: flex;
  flex-direction: column;
  gap: 0;
}
</style>
