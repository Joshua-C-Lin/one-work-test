<script setup lang="ts">
/**
 * 報餐紀錄：先占位，篩選條預期與自助餐共用「地點 id、週次 value」。
 */
import MealPageShell from '@/components/MealPageShell.vue'
import {
  defaultDiningLocation,
  defaultMealWeek,
  getDiningLocationLabel,
  getMealWeekLabel,
} from '@/mock/mealShared.mockData'
</script>

<template>
  <MealPageShell
    title="報餐紀錄"
    description="列表尚未接 API；之後查詢條件會與自助餐同一套地點／週次代碼，方便後端 join。"
  >
    <a-alert
      type="info"
      show-icon
      message="預期篩選欄位"
      :description="`預設地點：${getDiningLocationLabel(defaultDiningLocation)}（${defaultDiningLocation}）`"
      style="margin-bottom: 12px"
    />
    <a-alert
      type="info"
      show-icon
      message="預設週次"
      :description="`預設週：${getMealWeekLabel(defaultMealWeek)}（${defaultMealWeek}）`"
    />
    <a-empty />
  </MealPageShell>
</template>
