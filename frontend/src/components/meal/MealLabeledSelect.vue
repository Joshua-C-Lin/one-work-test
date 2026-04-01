<script setup lang="ts">
/**
 * 標籤 + 下拉選單（用餐地點、週次、時段等共用）。
 */
import type { MealSelectOption } from '@/types/mealShared'
import MealFilterField from '@/components/meal/MealFilterField.vue'

withDefaults(
  defineProps<{
    label: string
    options: readonly MealSelectOption[] | MealSelectOption[]
    showSearch?: boolean
    optionFilterProp?: string
  }>(),
  { showSearch: false, optionFilterProp: 'label' },
)

const model = defineModel<string>({ required: true })
</script>

<template>
  <MealFilterField :label="label">
    <a-select
      v-model:value="model"
      style="width: 100%"
      :show-search="showSearch"
      :option-filter-prop="showSearch ? optionFilterProp : undefined"
    >
      <a-select-option
        v-for="opt in options"
        :key="opt.value"
        :value="opt.value"
        :label="opt.label"
      >
        {{ opt.label }}
      </a-select-option>
    </a-select>
  </MealFilterField>
</template>
