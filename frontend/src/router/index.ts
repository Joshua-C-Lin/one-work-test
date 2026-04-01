import { createRouter, createWebHistory } from 'vue-router'

/**
 * 主題頁路由；history 模式之後丟給 nginx try_files 要設 fallback。
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/buffet' },
    {
      path: '/records',
      name: 'records',
      component: () => import('@/views/MealRecordsPlaceholderPage.vue'),
      meta: { title: '報餐紀錄' },
    },
    {
      path: '/buffet',
      name: 'buffet',
      component: () => import('@/views/BuffetMealPage.vue'),
      meta: { title: '自助餐報餐' },
    },
    {
      path: '/bento',
      name: 'bento',
      component: () => import('@/views/BentoMealPage.vue'),
      meta: { title: '便當報餐' },
    },
    {
      path: '/combo',
      name: 'combo',
      component: () => import('@/views/ComboMealPage.vue'),
      meta: { title: '套餐報餐' },
    },
    {
      path: '/weekly-menu',
      name: 'weekly-menu',
      component: () => import('@/views/WeeklyMenuPlaceholderPage.vue'),
      meta: { title: '每週菜單' },
    },
  ],
})

router.afterEach((to) => {
  if (typeof to.meta.title === 'string') {
    document.title = `${to.meta.title} · 餐食預約`
  }
})

export default router
