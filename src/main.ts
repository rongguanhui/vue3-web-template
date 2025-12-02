import { createApp } from 'vue'
import { createPinia } from 'pinia'

// 导入根组件
import App from './App.vue'
// 导入路由
import router from './router'

// 完整引入 Element Plus
import ElementPlus from 'element-plus'
// 引入 Element Plus 默认样式
import 'element-plus/dist/index.css'
// 引入 Element Plus 暗黑模式样式 (可选)
// import 'element-plus/theme-chalk/dark/css-vars.css';
// 引入 Element Plus 图标库
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 导入全局自定义 SCSS 样式
import '@/assets/scss/index.scss'

// Import the i18n instance
import i18n from './locales/'

// --- 创建 Vue 应用实例 ---
const app = createApp(App)

// --- 全局注册 Element Plus 图标 ---
// 这是一个高效的实践，避免在每个组件中单独导入图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// --- 使用插件 ---
// 1. 安装 Pinia 进行状态管理
app.use(createPinia())
// 2. 安装 Vue Router
app.use(router)
// 3. 安装 Element Plus UI 组件库
app.use(ElementPlus)
// Use the i18n plugin
app.use(i18n)

// --- 挂载应用 ---
app.mount('#app')
