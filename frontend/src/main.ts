import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Antd from 'ant-design-vue'
import App from './App.vue'
import router from './router'
import './style.css'
import './styles/buffet-modal.css'

/**
 * 應用程式入口：掛載 Pinia、Router、Ant Design Vue 全家桶。
 * 樣式走 antd 內建 css-in-js，不再額外 import 一整包 antd.less。
 */
const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(Antd)
app.mount('#app')
