<script setup lang="ts">
/**
 * 套餐格線卡片：左縮圖、中間名稱／單價／備註、右側份數。
 * 不在「份數為 0」時整卡淡化，避免誤以為不可點選（仍可按 + 加份數）。
 */
import { computed, ref, watch } from 'vue'
import type { ComboGridItem } from '@/types/meal'
import { resolveApiAssetUrl } from '@/utils/resolveApiAssetUrl'

const quantity = defineModel<number>('quantity', { default: 0 })

const props = defineProps<{
  item: ComboGridItem
  /** 客製儲存後的一行摘要；優先於 item.note */
  summaryLine?: string
}>()

const emit = defineEmits<{
  openCustomize: []
}>()

const imgSrc = computed(() => resolveApiAssetUrl(props.item.imageUrl))
const imgFailed = ref(false)

watch(
  () => props.item.imageUrl,
  () => {
    imgFailed.value = false
  },
)

const hasQty = computed(() => (Number(quantity.value) || 0) > 0)

const clickable = computed(() => !!props.item.customizable)

function onMainClick() {
  if (!props.item.customizable) return
  emit('openCustomize')
}

function onImgError() {
  imgFailed.value = true
}
</script>

<template>
  <div
    class="combo-grid-card"
    :class="{
      'combo-grid-card--active': hasQty,
      'combo-grid-card--clickable': clickable,
    }"
  >
    <div class="combo-grid-card__main" @click="onMainClick">
      <div class="combo-grid-card__thumb-wrap">
      <img
        v-if="imgSrc && !imgFailed"
        class="combo-grid-card__thumb"
        :src="imgSrc"
        :alt="item.name"
        loading="lazy"
        decoding="async"
        @error="onImgError"
      />
      <div
        v-else
        class="combo-grid-card__thumb combo-grid-card__thumb--ph"
        aria-hidden="true"
      />
      </div>
      <div class="combo-grid-card__meta">
        <div class="combo-grid-card__title">{{ item.name }}</div>
        <div class="combo-grid-card__price">${{ item.price }}</div>
        <p v-if="summaryLine" class="combo-grid-card__note">{{ summaryLine }}</p>
        <p v-else-if="item.note" class="combo-grid-card__note">{{ item.note }}</p>
        <p
          v-else-if="item.customizable && hasQty"
          class="combo-grid-card__hint"
        >
          點擊設定客製選項
        </p>
      </div>
    </div>
    <div class="combo-grid-card__step-wrap" @click.stop>
      <a-input-number
        v-model:value="quantity"
        :min="0"
        :max="99"
        :controls="true"
        class="combo-grid-card__step"
      />
    </div>
  </div>
</template>

<style scoped>
.combo-grid-card {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 64px;
  padding: 8px 10px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #f0f0f0;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}
.combo-grid-card--active {
  border-color: #91caff;
  box-shadow: 0 0 0 1px rgba(22, 119, 255, 0.12);
}
.combo-grid-card--clickable .combo-grid-card__main {
  cursor: pointer;
}
.combo-grid-card--clickable .combo-grid-card__main:hover {
  outline: 1px solid rgba(22, 119, 255, 0.35);
  outline-offset: 2px;
  border-radius: 6px;
}
.combo-grid-card__main {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
}
.combo-grid-card__hint {
  margin: 4px 0 0;
  font-size: 12px;
  color: #1677ff;
  line-height: 1.35;
}
.combo-grid-card__thumb-wrap {
  flex-shrink: 0;
}
.combo-grid-card__thumb {
  width: 52px;
  height: 52px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid #f0f0f0;
  display: block;
  background: #fafafa;
}
.combo-grid-card__thumb--ph {
  background: linear-gradient(135deg, #f0f0f0 0%, #e6e6e6 100%);
}
.combo-grid-card__meta {
  flex: 1;
  min-width: 0;
}
.combo-grid-card__title {
  font-weight: 600;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
  line-height: 1.35;
}
.combo-grid-card__price {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
  margin-top: 2px;
}
.combo-grid-card__note {
  margin: 4px 0 0;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  line-height: 1.35;
}
.combo-grid-card__step-wrap {
  flex-shrink: 0;
  align-self: center;
}
.combo-grid-card__step {
  width: 108px;
}
.combo-grid-card__step :deep(.ant-input-number-input) {
  text-align: center;
}
</style>
