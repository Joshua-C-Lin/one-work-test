<script setup lang="ts">
/**
 * 無預設 footer 的 a-modal 包裝（套餐客製／成功彈窗等共用）。
 */
const open = defineModel<boolean>('open', { default: false })

withDefaults(
  defineProps<{
    width?: string | number
    closable?: boolean
    maskClosable?: boolean
    wrapClassName?: string
  }>(),
  {
    closable: true,
    maskClosable: true,
  },
)

defineEmits<{
  cancel: []
}>()
</script>

<template>
  <a-modal
    v-model:open="open"
    :width="width"
    :footer="null"
    :closable="closable"
    :mask-closable="maskClosable"
    :wrap-class-name="wrapClassName"
    destroy-on-close
    @cancel="$emit('cancel')"
  >
    <template #title>
      <slot name="title" />
    </template>
    <slot />
  </a-modal>
</template>
