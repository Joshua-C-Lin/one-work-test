<script setup lang="ts">
/**
 * 頁面二：便當 — 設計稿：篩選列僅「搜尋」、截止說明、操作列（預付金額＝依份數計價／聯絡電話／送出）、依週次分日＋午餐／晚餐摺疊格。
 * 週曆與圖片：GET /api/bento/catalog；篩選選項：GET /api/buffet/meta。
 */
import { computed, provide } from 'vue'
import { bentoQuantitiesKey } from '@/injection/bentoOrder'
import BentoDaySection from '@/components/bento/BentoDaySection.vue'
import MealDeadlinePanel from '@/components/meal/MealDeadlinePanel.vue'
import MealFilterToolbar from '@/components/meal/MealFilterToolbar.vue'
import MealPageShell from '@/components/MealPageShell.vue'
import { useBentoReservation } from '@/composables/useBentoReservation'
import type { BentoCatalogMenuItem } from '@/types/bentoApi'

const {
  loading,
  submitting,
  buffetMeta,
  location,
  week,
  catalog,
  catalogLoaded,
  quantities,
  contactPhone,
  remark,
  totalPrice,
  submitButtonLabel,
  showUnsavedOnlyHint,
  search,
  submit,
} = useBentoReservation()

provide(bentoQuantitiesKey, quantities)

const menuByKey = computed<Record<string, BentoCatalogMenuItem>>(() => {
  const c = catalog.value
  if (!c) return {}
  return Object.fromEntries(c.menu.map((m) => [m.key, m]))
})

/** 設計稿：週二午餐預設展開（第一個可訂日之午餐格） */
const expandSlotId = computed(() => {
  const c = catalog.value
  if (!c?.weekDays) return null
  for (const d of c.weekDays) {
    if (d.status !== 'open' || !d.meals) continue
    for (const m of d.meals) {
      if (m.orderable && m.tone === 'lunch') return m.id
    }
  }
  return null
})

const deadlineLines = computed(() => {
  const c = catalog.value
  if (c?.deadlineLines?.length) return c.deadlineLines
  return buffetMeta.value?.deadlineLines ?? []
})

const deadlineTitle = computed(() =>
  catalog.value?.deadlineLines?.length ? '便當報餐截止時間' : '報餐截止時間',
)
</script>

<template>
  <MealPageShell title="便當報餐" :fluid="true">
    <div v-if="buffetMeta" class="bento-page">
      <MealFilterToolbar
        v-model:location="location"
        v-model:week="week"
        :location-options="buffetMeta.locationOptions"
        :week-options="buffetMeta.weekOptions"
        :show-submit="false"
        @search="search"
      />

      <MealDeadlinePanel :title="deadlineTitle" :lines="deadlineLines" />

      <p v-if="showUnsavedOnlyHint" class="bento-page__hint">
        目前份數為瀏覽器暫存、尚未送出；首次送出後即建立訂單，按鈕會改為「修改報餐」。
      </p>

      <div class="bento-page__action-bar">
        <div class="bento-page__prepaid">
          <span class="bento-page__prepaid-label">預付金額</span>
          <span class="bento-page__prepaid-value">${{ totalPrice }}</span>
        </div>
        <div class="bento-page__action-right">
          <div class="bento-page__contact-inline">
            <span class="bento-page__contact-label">＊分機或聯絡電話</span>
            <a-input v-model:value="contactPhone" placeholder="#5311" />
          </div>
          <a-button
            type="primary"
            class="bento-page__submit"
            :loading="submitting"
            @click="submit"
          >
            {{ submitButtonLabel }}
          </a-button>
        </div>
      </div>

      <div v-if="catalogLoaded" class="bento-page__meta-row">
        <div class="bento-page__remark">
          <span class="bento-page__meta-label">備註</span>
          <a-input
            v-model:value="remark"
            placeholder="可加註不要辣等"
            allow-clear
            style="max-width: 360px"
          />
        </div>
      </div>

      <a-spin :spinning="loading">
        <a-empty
          v-if="!catalogLoaded && !loading"
          class="bento-page__empty"
          description="請選擇用餐地點與週次後按「搜尋」載入便當週曆"
        />
        <template v-else-if="catalogLoaded && catalog">
          <p class="bento-page__supplier">{{ catalog.supplierName }}</p>
          <p v-if="catalog.filterSummary" class="bento-page__filter-sum">
            本次資料：{{ catalog.filterSummary }}
          </p>
          <div class="bento-page__week">
            <BentoDaySection
              v-for="day in catalog.weekDays"
              :key="day.id"
              :day="day"
              :menu-by-key="menuByKey"
              :expand-slot-id="expandSlotId"
            />
          </div>
        </template>
      </a-spin>
    </div>
    <a-empty v-else description="尚未載入資料，請確認後端已啟動" />
  </MealPageShell>
</template>

<style scoped>
.bento-page__hint {
  margin: 0 0 10px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.55);
  line-height: 1.5;
}
.bento-page__action-bar {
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
.bento-page__prepaid {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.bento-page__prepaid-label {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.55);
}
.bento-page__prepaid-value {
  font-size: 28px;
  font-weight: 600;
  color: #1677ff;
  line-height: 1.2;
}
.bento-page__action-right {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px 16px;
}
.bento-page__contact-inline {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 200px;
}
.bento-page__contact-label {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
}
.bento-page__submit {
  background: #52c41a !important;
  border-color: #52c41a !important;
  color: #fff !important;
  height: 36px;
  padding: 0 20px;
}
.bento-page__meta-row {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  align-items: center;
}
.bento-page__meta-label {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
  margin-right: 10px;
}
.bento-page__remark {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.bento-page__supplier {
  margin: 16px 0 4px;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.65);
}
.bento-page__filter-sum {
  margin: 0 0 8px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
}
.bento-page__week {
  display: flex;
  flex-direction: column;
  margin-top: 4px;
}
.bento-page__empty {
  margin: 28px 0;
}
</style>
