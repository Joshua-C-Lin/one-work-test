<script setup lang="ts">
/**
 * 篩選列「標籤 + 控制項」共用外框（自助餐／便當／套餐篩選列一致）。
 */
defineProps<{
  label: string
}>()
</script>

<template>
  <div class="meal-filter-field">
    <span class="meal-filter-field__label">{{ label }}</span>
    <slot />
  </div>
</template>

<style scoped>
.meal-filter-field {
  width: 100%;
}
.meal-filter-field__label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
}
</style>
