<script setup lang="ts">
/**
 * 單日區塊：把「日期標題 + 各餐別卡片」封裝，父層週曆 v-for 只負責迭代天數。
 * 僅可訂餐格才綁 v-model:quantity，避免 quantities 出現無用 key。
 */
import { inject } from 'vue'
import type { BuffetDayBlock, BuffetMealSlot } from '@/types/meal'
import { buffetQuantitiesKey } from '@/injection/buffetOrder'
import BuffetMealSlotCard from '@/components/buffet/BuffetMealSlotCard.vue'

defineProps<{
  day: BuffetDayBlock
}>()

const quantities = inject(buffetQuantitiesKey)
if (!quantities) {
  throw new Error('BuffetDaySection: missing provide(buffetQuantitiesKey)')
}

function suspendText(day: BuffetDayBlock, slot: BuffetMealSlot): string {
  return slot.suspendNote ?? day.suspendReason ?? '暫停供餐'
}

</script>

<template>
  <section class="day-section">
    <div class="day-section__head">
      <span class="day-section__date">{{ day.date }}</span>
      <span class="day-section__week">({{ day.weekday }})</span>
    </div>

    <div v-if="day.status === 'menu-pending'" class="day-section__pending">
      尚未公佈菜色
    </div>

    <template v-else-if="day.status === 'suspended'">
      <a-alert
        type="warning"
        show-icon
        :message="day.suspendReason"
        style="margin-bottom: 12px"
      />
      <div v-if="day.meals" class="day-section__meals">
        <BuffetMealSlotCard
          v-for="mealSlot in day.meals"
          :key="mealSlot.id"
          :meal-slot="mealSlot"
          :day-suspended="true"
          :suspend-text="suspendText(day, mealSlot)"
          :interactive="false"
        />
      </div>
    </template>

    <div v-else-if="day.meals" class="day-section__meals">
      <template v-for="mealSlot in day.meals" :key="mealSlot.id">
        <BuffetMealSlotCard
          v-if="mealSlot.orderable"
          v-model:quantity="quantities[mealSlot.id]"
          :meal-slot="mealSlot"
          :suspend-text="suspendText(day, mealSlot)"
          :interactive="true"
          :past-locked="mealSlot.editable === false"
        />
        <BuffetMealSlotCard
          v-else
          :meal-slot="mealSlot"
          :suspend-text="suspendText(day, mealSlot)"
          :interactive="false"
        />
      </template>
    </div>
  </section>
</template>

<style scoped>
.day-section {
  margin-bottom: 4px;
}
.day-section__head {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
}
.day-section__date {
  margin-right: 6px;
}
.day-section__pending {
  padding: 16px;
  background: #fff;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
  color: rgba(0, 0, 0, 0.45);
}
.day-section__meals {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
