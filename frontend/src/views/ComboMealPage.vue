<script setup lang="ts">
/**
 * 頁面三：套餐 — 對齊設計稿（篩選列、注意文案、預付／聯絡／送出、四欄橫向卡片＋份數）。
 */
import { computed } from 'vue'
import ComboCustomizeModal from '@/components/combo/ComboCustomizeModal.vue'
import ComboFilterToolbar from '@/components/combo/ComboFilterToolbar.vue'
import ComboGridCard from '@/components/combo/ComboGridCard.vue'
import ComboOrderSuccessModal from '@/components/combo/ComboOrderSuccessModal.vue'
import MealDeadlinePanel from '@/components/meal/MealDeadlinePanel.vue'
import MealPageShell from '@/components/MealPageShell.vue'
import { useComboReservation } from '@/composables/useComboReservation'

const {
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
} = useComboReservation()

/** 僅送出中鎖定按鈕；未填電話／未選份數改由 submit() 內 Modal 提示，避免整顆按鈕呈現 disabled 灰態 */
const submitDisabled = computed(() => submitting.value)
</script>

<template>
  <MealPageShell title="套餐報餐" :fluid="true">
    <div v-if="buffetMeta && metaLoaded" class="combo-page">
      <ComboFilterToolbar
        v-model:location="location"
        v-model:meal-date="mealDate"
        v-model:meal-slot="mealSlot"
        v-model:pickup-time="pickupTime"
        :location-options="buffetMeta.locationOptions"
        @search="search"
      />

      <MealDeadlinePanel title="報餐截止時間" :lines="deadlineLines" />

      <p class="combo-page__notice">*注意：套餐送出後不可編輯、取消！</p>

      <div class="combo-page__action-bar">
        <div class="combo-page__prepaid">
          <span class="combo-page__prepaid-label">預付金額</span>
          <span class="combo-page__prepaid-value">${{ totalPrice }}</span>
        </div>
        <div class="combo-page__action-right">
          <div class="combo-page__contact-inline">
            <span class="combo-page__contact-label">＊分機或聯絡電話</span>
            <a-input v-model:value="contactPhone" placeholder="#5311" />
          </div>
          <a-button
            type="primary"
            class="combo-page__submit"
            :loading="submitting"
            :disabled="submitDisabled"
            @click="submit"
          >
            {{ submitButtonLabel }}
          </a-button>
        </div>
      </div>

      <a-spin :spinning="loading">
        <a-empty
          v-if="!catalogLoaded && !loading"
          class="combo-page__empty"
          description="請設定篩選條件後按「搜尋」載入套餐"
        />
        <div v-else-if="catalogLoaded && catalog" class="combo-page__grid">
          <ComboGridCard
            v-for="item in catalog.items"
            :key="item.id"
            v-model:quantity="quantities[item.id]"
            :item="item"
            :summary-line="customizationSummary(item.id)"
            @open-customize="() => openCustomize(item.id)"
          />
        </div>
      </a-spin>

      <ComboCustomizeModal
        v-model:open="customizeModalOpen"
        :item="currentCustomizeItem"
        :initial="initialCustomizationForModal"
        @save="saveCustomizationFromModal"
      />

      <ComboOrderSuccessModal
        v-model:open="successModalOpen"
        :data="successData"
      />
    </div>
    <a-empty v-else description="尚未載入資料，請確認後端已啟動" />
  </MealPageShell>
</template>

<style scoped>
.combo-page__notice {
  margin: 12px 0 0;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
  line-height: 1.5;
}
.combo-page__action-bar {
  margin-top: 16px;
  padding: 14px 16px;
  background: #fafafa;
  border-radius: 8px;
  border: 1px solid #f0f0f0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 24px;
}
.combo-page__prepaid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.combo-page__prepaid-label {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.55);
}
.combo-page__prepaid-value {
  font-size: 28px;
  font-weight: 600;
  color: #1677ff;
  line-height: 1.2;
}
.combo-page__action-right {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px 16px;
}
.combo-page__contact-inline {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 200px;
}
.combo-page__contact-label {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
}
.combo-page__submit {
  background: #52c41a !important;
  border-color: #52c41a !important;
  color: #fff !important;
  height: 36px;
  padding: 0 20px;
}
.combo-page__grid {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px 14px;
}
@media (max-width: 992px) {
  .combo-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 576px) {
  .combo-page__grid {
    grid-template-columns: 1fr;
  }
}
.combo-page__empty {
  margin: 28px 0;
}
</style>
