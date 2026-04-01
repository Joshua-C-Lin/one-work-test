<script setup lang="ts">
/**
 * 便當品項橫列：後端圖檔 + 名稱／單價 + 份數。
 */
import { computed, ref, watch } from 'vue'
import { resolveApiAssetUrl } from '@/utils/resolveApiAssetUrl'

const quantity = defineModel<number>('quantity', { default: 0 })

const props = defineProps<{
  title: string
  price: number
  imageUrl?: string
}>()

const imgSrc = computed(() => resolveApiAssetUrl(props.imageUrl))
const imgFailed = ref(false)

watch(
  () => props.imageUrl,
  () => {
    imgFailed.value = false
  },
)

function onImgError() {
  imgFailed.value = true
}
</script>

<template>
  <div class="bento-item-row">
    <div class="bento-item-row__thumb-wrap">
      <img
        v-if="imgSrc && !imgFailed"
        class="bento-item-row__thumb"
        :src="imgSrc"
        :alt="title"
        loading="lazy"
        decoding="async"
        @error="onImgError"
      />
      <div
        v-else
        class="bento-item-row__thumb bento-item-row__thumb--ph"
        aria-hidden="true"
        :title="imgFailed ? '圖片載入失敗' : undefined"
      />
    </div>
    <div class="bento-item-row__meta">
      <div class="bento-item-row__title">{{ title }}</div>
      <div class="bento-item-row__price">${{ price }}</div>
    </div>
    <a-input-number v-model:value="quantity" :min="0" class="bento-item-row__step" />
  </div>
</template>

<style scoped>
.bento-item-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.bento-item-row:last-child {
  border-bottom: none;
}
.bento-item-row__thumb-wrap {
  flex-shrink: 0;
}
.bento-item-row__thumb {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid #f0f0f0;
  display: block;
  background: #fafafa;
}
.bento-item-row__thumb--ph {
  background: linear-gradient(135deg, #f0f0f0 0%, #e6e6e6 100%);
}
.bento-item-row__meta {
  flex: 1;
  min-width: 0;
}
.bento-item-row__title {
  font-weight: 500;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
}
.bento-item-row__price {
  font-size: 13px;
  color: #cf1322;
  font-weight: 600;
  margin-top: 2px;
}
.bento-item-row__step {
  flex-shrink: 0;
}
</style>
