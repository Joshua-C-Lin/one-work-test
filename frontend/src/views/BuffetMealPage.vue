<script setup lang="ts">
/**
 * 頁面一：自助餐 — 篩選選項來自 GET /api/buffet/meta；週曆須按「搜尋」才 GET /api/buffet/schedule。
 */
import { provide } from 'vue'
import { buffetQuantitiesKey } from '@/injection/buffetOrder'
import BuffetDaySection from '@/components/buffet/BuffetDaySection.vue'
import MealDeadlinePanel from '@/components/meal/MealDeadlinePanel.vue'
import MealFilterToolbar from '@/components/meal/MealFilterToolbar.vue'
import MealPageShell from '@/components/MealPageShell.vue'
import { useBuffetReservation } from '@/composables/useBuffetReservation'

const {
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
  submitButtonLabel,
  showUnsavedOnlyHint,
} = useBuffetReservation()

provide(buffetQuantitiesKey, quantities)
</script>

<template>
  <MealPageShell title="自助餐報餐" :fluid="true">
    <div v-if="buffetMeta" class="buffet-page">
      <MealFilterToolbar
        v-model:location="location"
        v-model:week="week"
        :location-options="buffetMeta.locationOptions"
        :week-options="buffetMeta.weekOptions"
        :submitting="submitting"
        :submit-label="submitButtonLabel"
        @search="search"
        @submit="submit"
      />

      <p v-if="showUnsavedOnlyHint" class="buffet-page__hint">
        目前份數為瀏覽器暫存、尚未送出；首次送出後即建立訂單，按鈕會改為「修改報餐」。
      </p>

      <MealDeadlinePanel :lines="buffetMeta.deadlineLines" />

      <!-- Spin 只包住週曆，避免遮罩擋住篩選列導致地點／週次無法點選 -->
      <a-spin :spinning="loading">
        <div v-if="scheduleLoaded" class="buffet-page__week">
          <BuffetDaySection
            v-for="day in weekDays"
            :key="`${week}-${location}-${day.id}`"
            :day="day"
          />
        </div>
        <a-empty
          v-else-if="!loading"
          class="buffet-page__empty"
          description="請選擇用餐地點與週次後按「搜尋」載入週曆"
        />
      </a-spin>
    </div>
    <a-empty v-else description="尚未載入資料，請確認後端已啟動" />
  </MealPageShell>
</template>

<style scoped>
.buffet-page__hint {
  margin: 0 0 10px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.55);
  line-height: 1.5;
}
.buffet-page__empty {
  margin: 24px 0;
}
.buffet-page__week {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 8px;
}
</style>
