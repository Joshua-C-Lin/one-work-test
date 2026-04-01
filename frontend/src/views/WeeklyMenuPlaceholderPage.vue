<script setup lang="ts">
/**
 * 每週菜單：示範與自助餐共用「地點／週次」資料來源，之後換成菜單 PDF 或圖檔網址即可。
 */
import MealPageShell from '@/components/MealPageShell.vue'
import {
  diningLocationOptions,
  getMealWeekLabel,
  mealWeekPeriodOptions,
} from '@/mock/mealShared.mockData'

const weekRows = mealWeekPeriodOptions.map((w) => ({
  key: w.value,
  week: w.label,
  yearMonth: `${w.year} 年 ${w.month} 月`,
  index: `第 ${w.weekIndex} 週`,
}))
</script>

<template>
  <MealPageShell title="每週菜單" description="週次與自助餐篩選共用同一組假資料，避免日後各頁選項不一致。">
    <a-typography-title :level="5">系統內建週次（與報餐篩選一致）</a-typography-title>
    <a-table
      size="small"
      :columns="[
        { title: '週次 value', dataIndex: 'key', key: 'key' },
        { title: '顯示', dataIndex: 'week', key: 'week' },
        { title: '年月', dataIndex: 'yearMonth', key: 'yearMonth' },
        { title: '週序', dataIndex: 'index', key: 'index' },
      ]"
      :data-source="weekRows"
      :pagination="false"
      row-key="key"
      style="margin-bottom: 24px"
    />

    <a-typography-title :level="5">供餐地點（與取餐號抬頭一致）</a-typography-title>
    <a-descriptions bordered size="small" :column="1">
      <a-descriptions-item
        v-for="loc in diningLocationOptions"
        :key="loc.value"
        :label="loc.label"
      >
        value: {{ loc.value }}
        <template v-if="loc.shortCode"> · 代碼 {{ loc.shortCode }}</template>
      </a-descriptions-item>
    </a-descriptions>

    <p class="hint">目前週次標籤範例：{{ getMealWeekLabel('2026-w4') }}</p>
  </MealPageShell>
</template>

<style scoped>
.hint {
  margin-top: 16px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 13px;
}
</style>
