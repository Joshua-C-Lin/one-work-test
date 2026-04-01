<script setup lang="ts">
/**
 * 用餐地點 + 週次篩選列：自助餐、之後報餐紀錄依地點／週查詢可再包一層共用。
 * 用 defineModel 雙向綁定，父層不必寫一堆 @update。
 */
import type { MealSelectOption } from '@/types/mealShared'
import MealLabeledSelect from '@/components/meal/MealLabeledSelect.vue'

const props = withDefaults(
  defineProps<{
    locationOptions: readonly MealSelectOption[] | MealSelectOption[]
    weekOptions: readonly MealSelectOption[] | MealSelectOption[]
    submitting?: boolean
    /** 自助餐：首次「送出報餐」，後端已有訂單時「修改報餐」 */
    submitLabel?: string
    /** 便當頁：送出改在下方操作列時設為 false，此列只顯示「搜尋」 */
    showSubmit?: boolean
  }>(),
  { submitLabel: '送出報餐', showSubmit: true },
)

defineEmits<{
  search: []
  submit: []
}>()

const location = defineModel<string>('location', { required: true })
const week = defineModel<string>('week', { required: true })
</script>

<template>
  <div class="meal-filter">
    <a-row :gutter="[16, 16]" align="middle">
      <a-col :xs="24" :md="8">
        <MealLabeledSelect
          v-model="location"
          label="用餐地點"
          :options="props.locationOptions"
          show-search
        />
      </a-col>
      <a-col :xs="24" :md="8">
        <MealLabeledSelect
          v-model="week"
          label="用餐日期（週次）"
          :options="props.weekOptions"
        />
      </a-col>
      <a-col :xs="24" :md="8" class="meal-filter__actions">
        <a-button @click="$emit('search')">搜尋</a-button>
        <a-button
          v-if="props.showSubmit"
          type="primary"
          class="meal-filter__submit"
          :loading="props.submitting"
          @click="$emit('submit')"
        >
          {{ props.submitLabel }}
        </a-button>
      </a-col>
    </a-row>
  </div>
</template>

<style scoped>
.meal-filter__actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  flex-wrap: wrap;
}
.meal-filter__submit {
  background: #52c41a !important;
  border-color: #52c41a !important;
  color: #fff !important;
}
</style>
