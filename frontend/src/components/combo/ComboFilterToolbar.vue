<script setup lang="ts">
/**
 * 套餐頁篩選：用餐地點、用餐日期、時段、取餐時間、outline「搜尋」（對齊設計稿）。
 */
import type { Dayjs } from 'dayjs'
import type { MealSelectOption } from '@/types/mealShared'
import MealFilterField from '@/components/meal/MealFilterField.vue'
import MealLabeledSelect from '@/components/meal/MealLabeledSelect.vue'
import datePickerLocale from 'ant-design-vue/es/date-picker/locale/zh_TW'
import timePickerLocale from 'ant-design-vue/es/time-picker/locale/zh_TW'

defineProps<{
  locationOptions: readonly MealSelectOption[] | MealSelectOption[]
}>()

defineEmits<{
  search: []
}>()

const location = defineModel<string>('location', { required: true })
const mealDate = defineModel<Dayjs | null>('mealDate', { required: true })
const mealSlot = defineModel<string>('mealSlot', { required: true })
const pickupTime = defineModel<Dayjs | null>('pickupTime', { required: true })

const slotOptions = [
  { label: '早餐', value: 'breakfast' },
  { label: '午餐', value: 'lunch' },
  { label: '下午茶', value: 'afternoon' },
  { label: '晚餐', value: 'dinner' },
] as const
</script>

<template>
  <div class="combo-filter">
    <a-row :gutter="[12, 12]" align="middle">
      <a-col :xs="24" :sm="12" :lg="5">
        <MealLabeledSelect
          v-model="location"
          label="用餐地點"
          :options="locationOptions"
          show-search
        />
      </a-col>
      <a-col :xs="24" :sm="12" :lg="5">
        <MealFilterField label="用餐日期">
          <a-date-picker
            v-model:value="mealDate"
            style="width: 100%"
            :locale="datePickerLocale"
            format="YYYY/MM/DD"
          />
        </MealFilterField>
      </a-col>
      <a-col :xs="24" :sm="12" :lg="4">
        <MealLabeledSelect v-model="mealSlot" label="時段" :options="slotOptions" />
      </a-col>
      <a-col :xs="24" :sm="12" :lg="5">
        <MealFilterField label="取餐時間">
          <a-time-picker
            v-model:value="pickupTime"
            style="width: 100%"
            :locale="timePickerLocale"
            format="HH:mm"
            :minute-step="5"
          />
        </MealFilterField>
      </a-col>
      <a-col :xs="24" :sm="24" :lg="5" class="combo-filter__actions">
        <a-button class="combo-filter__search-btn" @click="$emit('search')">
          搜尋
        </a-button>
      </a-col>
    </a-row>
  </div>
</template>

<style scoped>
.combo-filter__actions {
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  min-height: 52px;
}
.combo-filter__search-btn {
  min-width: 88px;
  height: 32px;
  border-color: #1677ff !important;
  color: #1677ff !important;
  background: #fff !important;
}
.combo-filter__search-btn:hover {
  border-color: #4096ff !important;
  color: #4096ff !important;
}
</style>
