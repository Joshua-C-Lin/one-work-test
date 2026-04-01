<script setup lang="ts">
/**
 * 套餐報餐成功彈窗：資料來自 POST /api/combo 回傳（取餐號、抬頭、品項明細、預付金額）。
 */
import { computed } from 'vue'
import MealModalShell from '@/components/meal/MealModalShell.vue'
import { comboOrderSuccessUi } from '@/configs/comboOrderSuccess.config'
import type { ComboOrderSuccessResponse } from '@/types/comboApi'

const ui = comboOrderSuccessUi

const open = defineModel<boolean>('open', { default: false })

const props = defineProps<{
  data: ComboOrderSuccessResponse | null
}>()

const emit = defineEmits<{
  close: []
}>()

const d = computed(() => props.data)

function onClose() {
  open.value = false
  emit('close')
}
</script>

<template>
  <MealModalShell
    v-model:open="open"
    :width="ui.modalWidth"
    :closable="false"
    :mask-closable="true"
    wrap-class-name="combo-order-success-modal-wrap"
    @cancel="onClose"
  >
    <template #title>
      <div class="combo-success-modal__head">
        <button
          type="button"
          class="combo-success-modal__close"
          aria-label="關閉"
          @click="onClose"
        >
          ×
        </button>
        <div class="combo-success-modal__head-main">
          <span class="combo-success-modal__check" aria-hidden="true">✓</span>
          <span class="combo-success-modal__title">{{ ui.title }}</span>
        </div>
      </div>
    </template>

    <div v-if="d" class="combo-success-modal__body">
      <div class="combo-success-modal__info">
        <div class="combo-success-modal__pickup">
          {{ ui.pickupLabel }}
          <span class="combo-success-modal__pickup-no">{{ d.pickupNo }}</span>
        </div>
        <div class="combo-success-modal__headline">{{ d.headerLine }}</div>
        <div class="combo-success-modal__time">{{ d.displayDateTime }}</div>
      </div>

      <div class="combo-success-modal__lines">
        <div
          v-for="(line, idx) in d.lines"
          :key="idx"
          class="combo-success-modal__line"
        >
          <div class="combo-success-modal__line-text">
            <div class="combo-success-modal__line-name">{{ line.name }}</div>
            <div v-if="line.detail" class="combo-success-modal__line-detail">
              {{ line.detail }}
            </div>
          </div>
          <div class="combo-success-modal__line-price">${{ line.lineTotal }}</div>
        </div>
      </div>

      <div class="combo-success-modal__footer">
        <div class="combo-success-modal__contact-row">
          <span class="combo-success-modal__contact-label">{{ ui.contactLabel }}</span>
          <span class="combo-success-modal__contact-val">{{ d.contactPhone || '—' }}</span>
        </div>
        <div class="combo-success-modal__pay-row">
          <span class="combo-success-modal__pay-method">{{ d.paymentMethod }}</span>
          <span class="combo-success-modal__total-wrap">
            {{ ui.prepaidLabel }}
            <span class="combo-success-modal__total">${{ d.totalPrice }}</span>
          </span>
        </div>
      </div>
    </div>
  </MealModalShell>
</template>

<style scoped>
.combo-success-modal__head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 8px;
}
.combo-success-modal__close {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  font-size: 22px;
  line-height: 1;
  color: rgba(0, 0, 0, 0.45);
  cursor: pointer;
  border-radius: 4px;
}
.combo-success-modal__close:hover {
  color: rgba(0, 0, 0, 0.85);
  background: rgba(0, 0, 0, 0.04);
}
.combo-success-modal__head-main {
  display: flex;
  align-items: center;
  gap: 8px;
}
.combo-success-modal__check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #52c41a;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}
.combo-success-modal__title {
  font-size: 16px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}
.combo-success-modal__body {
  padding-top: 4px;
}
.combo-success-modal__info {
  padding: 12px 14px;
  background: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 12px;
}
.combo-success-modal__pickup {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.65);
}
.combo-success-modal__pickup-no {
  margin-left: 4px;
  font-size: 16px;
  font-weight: 600;
  color: #1677ff;
}
.combo-success-modal__headline {
  margin-top: 8px;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
}
.combo-success-modal__time {
  margin-top: 4px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.55);
}
.combo-success-modal__lines {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 12px;
}
.combo-success-modal__line {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  background: #f5f5f5;
  border-radius: 8px;
}
.combo-success-modal__line-name {
  font-size: 14px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}
.combo-success-modal__line-detail {
  margin-top: 4px;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  line-height: 1.4;
}
.combo-success-modal__line-price {
  flex-shrink: 0;
  font-size: 14px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.65);
}
.combo-success-modal__footer {
  padding-top: 8px;
  border-top: 1px solid #f0f0f0;
}
.combo-success-modal__contact-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  margin-bottom: 12px;
}
.combo-success-modal__contact-label {
  color: rgba(0, 0, 0, 0.55);
}
.combo-success-modal__contact-val {
  color: rgba(0, 0, 0, 0.85);
  font-weight: 500;
}
.combo-success-modal__pay-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.combo-success-modal__pay-method {
  font-size: 13px;
  color: #52c41a;
  font-weight: 500;
}
.combo-success-modal__total-wrap {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.55);
}
.combo-success-modal__total {
  margin-left: 6px;
  font-size: 20px;
  font-weight: 600;
  color: #1677ff;
}
</style>
