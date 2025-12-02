import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import NProgress from '@/plugins/nprogress'

import AuthLayout from '@/layout/AuthTwoColumnLayout.vue'
import MainLayout from '@/layout/MainLayout.vue'
import CenteredLayout from '@/layout/CenteredLayout.vue'

// 使用函数式导入实现路由懒加载，提升首屏性能
const LoginView = () => import('@/views/auth/LoginView.vue')
const RegisterView = () => import('@/views/auth/RegisterView.vue')

const routes: Array<RouteRecordRaw> = [
  {
    path: '/auth',
    component: AuthLayout,
    redirect: '/auth/login', // 默认访问 /auth 时重定向到登录页
    children: [
      {
        path: 'login',
        name: 'Login',
        component: LoginView,
        meta: { title: 'Login' },
      },
      {
        path: 'register',
        name: 'Register',
        component: RegisterView,
        meta: { title: 'Register' },
      },
    ],
  },
  // Standalone routes with the centered layout
  {
    path: '/user', // Using a different path prefix like '/user' or '/account' is good practice
    component: CenteredLayout,
    children: [
      {
        path: 'verifyEmail',
        name: 'VerifyEmail',
        component: () => import('@/views/auth/VerifyEmailView.vue'),
      },
      {
        path: 'forgotPassword',
        name: 'ForgotPassword',
        component: () => import('@/views/auth/ForgotPasswordView.vue'),
      },
      {
        path: 'resetPassword',
        name: 'ResetPassword',
        component: () => import('@/views/auth/ResetPasswordView.vue'),
      },
    ],
  },
  // 根路径重定向到认证页面，在用户登录后应重定向到后台主页
  {
    path: '/',
    redirect: '/auth',
  },
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/DashboardView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 导航守卫 (保持不变)
router.beforeEach((to, from, next) => {
  NProgress.start()

  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated
  const requiresAuth = to.meta.requiresAuth

  if (requiresAuth && !isAuthenticated) {
    NProgress.done()
    next({ name: 'Login' })
  } else if (to.name === 'Login' && isAuthenticated) {
    NProgress.done()
    next({ name: 'Dashboard' })
  } else {
    next()
  }
})

router.afterEach(() => {
  NProgress.done() // Finish the progress bar after navigation is complete
})

export default router
