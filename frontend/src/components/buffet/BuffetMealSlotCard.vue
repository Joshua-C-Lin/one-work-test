<script setup lang="ts">
/**
 * 單一餐別卡片：呈現與份數；不在此用 v-memo，避免切換地點／週次後仍沿用舊的 pastLocked。
 * quantity 可不接（例如整日暫停列），此時不會出現 stepper。
 */
import { buffetToneBar, buffetToneClass } from '@/configs/buffetSchedule.config'
import type { BuffetMealSlot } from '@/types/meal'

withDefaults(
  defineProps<{
    mealSlot: BuffetMealSlot
    daySuspended?: boolean
    suspendText?: string
    interactive?: boolean
    /** 已過取餐時段：顯示份數但不可改 */
    pastLocked?: boolean
  }>(),
  {
    daySuspended: false,
    suspendText: '',
    interactive: false,
    pastLocked: false,
  },
)

/** 未接 v-model 時（暫停列）不會用到 stepper */
const quantity = defineModel<number>('quantity', { default: 0, required: false })
</script>

<template>
  <div
    :class="[
      'slot-card',
      buffetToneClass[mealSlot.tone],
      !interactive || daySuspended ? 'slot-card--disabled' : '',
      pastLocked ? 'slot-card--past-locked' : '',
    ]"
  >
    <div
      class="slot-card__bar"
      :style="{ background: buffetToneBar[mealSlot.tone] }"
    />
    <div class="slot-card__body">
      <div class="slot-card__title">{{ mealSlot.label }}</div>
      <template v-if="!interactive">
        <div class="slot-card__muted">{{ suspendText }}</div>
      </template>
      <template v-else>
        <ul class="slot-card__menu">
          <li v-for="(dish, i) in mealSlot.menuItems" :key="i">{{ dish }}</li>
        </ul>
        <div class="slot-card__foot">
          <span class="slot-card__time">{{ mealSlot.timeRange }}</span>
          <a-input-number v-model:value="quantity" :min="0" :disabled="pastLocked" />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.slot-card {
  display: flex;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #f0f0f0;
}
.slot-card--disabled {
  opacity: 0.85;
}
.slot-card--past-locked :deep(.ant-input-number) {
  cursor: not-allowed;
}
.slot-card__bar {
  width: 6px;
  flex-shrink: 0;
}
.slot-card__body {
  flex: 1;
  padding: 12px 16px;
}
.slot-card--lunch .slot-card__body {
  background: #fffbe6;
}
.slot-card--afternoon .slot-card__body {
  background: #f6ffed;
}
.slot-card--dinner .slot-card__body {
  background: #e6f7ff;
}
.slot-card__title {
  font-weight: 600;
  margin-bottom: 8px;
}
.slot-card__muted {
  color: rgba(0, 0, 0, 0.45);
  font-size: 13px;
}
.slot-card__menu {
  margin: 0 0 10px;
  padding-left: 18px;
  font-size: 14px;
}
.slot-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.slot-card__time {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
}
</style>
