<script setup lang="ts">
/**
 * 套餐單品項客製化：設計稿 — 客製複選、飲料／甜度／冰量單選；儲存／取消。
 */
import { reactive, watch } from 'vue'
import MealModalShell from '@/components/meal/MealModalShell.vue'
import { mealModalWidth } from '@/configs/mealModal.config'
import type { ComboGridItem } from '@/types/meal'
import {
  cloneComboCustomization,
  COMBO_CUSTOM_OPTIONS,
  COMBO_DRINK_OPTIONS,
  COMBO_ICE_OPTIONS,
  COMBO_SWEETNESS_OPTIONS,
  type ComboCustomization,
} from '@/types/comboCustomization'

const open = defineModel<boolean>('open', { default: false })

const props = defineProps<{
  item: ComboGridItem | null
  initial: ComboCustomization
}>()

const emit = defineEmits<{
  save: [payload: ComboCustomization]
}>()

const draft = reactive<ComboCustomization>(
  cloneComboCustomization(props.initial),
)

watch(open, (v) => {
  if (v) {
    Object.assign(draft, cloneComboCustomization(props.initial))
  }
})

function onSave() {
  emit('save', cloneComboCustomization(draft))
  open.value = false
}

function onCancel() {
  open.value = false
}
</script>

<template>
  <MealModalShell
    v-model:open="open"
    :width="mealModalWidth.md"
    @cancel="onCancel"
  >
    <template #title>
      <div class="combo-modal__title-row">
        <span class="combo-modal__title-text">
          <template v-if="item">{{ item.name }}/${{ item.price }}</template>
        </span>
        <a-space :size="8" class="combo-modal__title-actions">
          <a-button type="primary" class="combo-modal__save" @click="onSave">
            儲存
          </a-button>
          <a-button danger @click="onCancel">取消</a-button>
        </a-space>
      </div>
    </template>

    <div v-if="item" class="combo-modal__body">
      <div class="combo-modal__section">
        <div class="combo-modal__label">客製選項</div>
        <a-checkbox-group v-model:value="draft.customs" class="combo-modal__opts">
          <a-checkbox
            v-for="o in COMBO_CUSTOM_OPTIONS"
            :key="o"
            :value="o"
          >
            {{ o }}
          </a-checkbox>
        </a-checkbox-group>
      </div>

      <div class="combo-modal__section">
        <div class="combo-modal__label">中杯飲料*1</div>
        <a-radio-group v-model:value="draft.drink" class="combo-modal__opts">
          <a-radio v-for="o in COMBO_DRINK_OPTIONS" :key="o" :value="o">
            {{ o }}
          </a-radio>
        </a-radio-group>
      </div>

      <div class="combo-modal__section">
        <div class="combo-modal__label">甜度</div>
        <a-radio-group v-model:value="draft.sweetness" class="combo-modal__opts">
          <a-radio v-for="o in COMBO_SWEETNESS_OPTIONS" :key="o" :value="o">
            {{ o }}
          </a-radio>
        </a-radio-group>
      </div>

      <div class="combo-modal__section">
        <div class="combo-modal__label">冰量</div>
        <a-radio-group v-model:value="draft.ice" class="combo-modal__opts">
          <a-radio v-for="o in COMBO_ICE_OPTIONS" :key="o" :value="o">
            {{ o }}
          </a-radio>
        </a-radio-group>
      </div>
    </div>
  </MealModalShell>
</template>

<style scoped>
.combo-modal__title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding-right: 32px;
}
.combo-modal__title-text {
  font-size: 16px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}
.combo-modal__save {
  background: #52c41a !important;
  border-color: #52c41a !important;
  color: #fff !important;
}
.combo-modal__body {
  padding-top: 8px;
}
.combo-modal__section {
  margin-bottom: 20px;
}
.combo-modal__section:last-child {
  margin-bottom: 0;
}
.combo-modal__label {
  font-size: 14px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
  margin-bottom: 10px;
}
.combo-modal__opts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
}
</style>
