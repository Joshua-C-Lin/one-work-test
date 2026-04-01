<script setup lang="ts">
/**
 * 三個頁面共用的外殼：標題區 + 內容 slot，
 * 之後若要加麵包屑或部門別提示，只改這一個元件。
 */
defineProps<{
  title: string
  description?: string
  /** 自助餐週曆較寬時拉滿容器，不必卡 960 */
  fluid?: boolean
}>()
</script>

<template>
  <div class="shell" :class="{ 'shell--fluid': fluid }">
    <header class="shell__head">
      <h1 class="shell__title">{{ title }}</h1>
      <p v-if="description" class="shell__desc">{{ description }}</p>
    </header>
    <section class="shell__body">
      <slot />
    </section>
  </div>
</template>

<style scoped>
.shell {
  max-width: 960px;
  margin: 0 auto;
}
.shell--fluid {
  max-width: 1120px;
}
.shell__head {
  margin-bottom: 16px;
}
.shell__title {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 600;
}
.shell__desc {
  margin: 0;
  color: rgba(0, 0, 0, 0.55);
  font-size: 14px;
}
.shell__body {
  padding: 8px 0 32px;
}
</style>
