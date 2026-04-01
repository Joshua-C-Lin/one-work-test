<script setup lang="ts">
/**
 * 截止時間說明區：自助餐頁與每週菜單提醒可共用同一組文案（來自 mock 或 API）。
 */
withDefaults(
  defineProps<{
    title?: string
    lines: readonly string[] | string[]
  }>(),
  {
    title: '自助餐報餐截止時間',
  },
)
</script>

<template>
  <div class="deadline-panel">
    <div class="deadline-panel__title">{{ title }}</div>
    <ul class="deadline-panel__list">
      <li v-for="(line, idx) in lines" :key="idx">{{ line }}</li>
    </ul>
  </div>
</template>

<style scoped>
.deadline-panel {
  margin-top: 16px;
  padding: 12px 16px;
  background: #fafafa;
  border-radius: 8px;
  border: 1px solid #f0f0f0;
}
.deadline-panel__title {
  font-weight: 600;
  margin-bottom: 8px;
}
.deadline-panel__list {
  margin: 0;
  padding-left: 20px;
  color: rgba(0, 0, 0, 0.65);
  font-size: 13px;
}
</style>
