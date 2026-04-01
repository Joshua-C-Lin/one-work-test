<script setup lang="ts">
/**
 * 頂部五個分頁與設計稿一致；淺色底 + 選中項底線，方便對照 UI。
 */
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();

const companyName = "大成";

const selected = computed(() => {
  const n = route.name;
  if (
    n === "records" ||
    n === "buffet" ||
    n === "bento" ||
    n === "combo" ||
    n === "weekly-menu"
  ) {
    return [String(n)];
  }
  return ["buffet"];
});

function onMenuClick({ key }: { key: string }) {
  router.push({ name: key });
}
</script>

<template>
  <a-layout class="layout-root">
    <a-layout-header class="header">
      <div class="brand">餐食預約系統</div>
      <a-menu
        mode="horizontal"
        :selected-keys="selected"
        class="top-menu"
        @click="onMenuClick"
      >
        <a-menu-item key="records">報餐紀錄</a-menu-item>
        <a-menu-item key="buffet">自助餐報餐</a-menu-item>
        <a-menu-item key="bento">便當報餐</a-menu-item>
        <a-menu-item key="combo">套餐報餐</a-menu-item>
        <a-menu-item key="weekly-menu">每週菜單</a-menu-item>
      </a-menu>
    </a-layout-header>
    <a-layout-content class="content">
      <router-view />
    </a-layout-content>
    <a-layout-footer class="footer">
      {{ companyName }} 餐食預約系統
    </a-layout-footer>
  </a-layout>
</template>

<style scoped>
.layout-root {
  min-height: 100vh;
  background: #fff;
}
.header {
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 0 24px;
  background: #fff !important;
  border-bottom: 1px solid #f0f0f0;
  line-height: 64px;
  height: auto !important;
  min-height: 64px;
}
.brand {
  color: rgba(0, 0, 0, 0.85);
  font-size: 18px;
  font-weight: 600;
  white-space: nowrap;
}
.top-menu {
  flex: 1;
  border-bottom: none !important;
  line-height: 62px !important;
  background: transparent !important;
}
.content {
  padding: 24px 16px 48px;
  background: #f5f5f5;
  min-height: calc(100vh - 64px - 70px);
}
.footer {
  text-align: center;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  background: #fff;
}
</style>
