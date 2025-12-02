import { HomeFilled, User, Setting, Cpu } from '@element-plus/icons-vue'
import type { Component } from 'vue'

// --- 类型定义 ---

// 菜单项接口
export interface MenuItem {
  name: string
  path: string
  icon?: Component // 存储 Vue 组件对象
  children?: MenuItem[]
}

// 菜单分类接口 (侧边栏的一级标题，如 ANALYTICS, MEMBERS)
export interface MenuCategory {
  title: string
  items: MenuItem[]
}

// --- 静态配置 (The Source of Truth) ---

export const menuConfig: MenuCategory[] = [
  {
    title: 'ANALYTICS',
    items: [{ name: 'Dashboard', path: '/dashboard', icon: HomeFilled }],
  },
  {
    title: 'CONFIGURATION',
    items: [
      {
        name: 'System Settings',
        path: '/settings',
        icon: Setting,
        children: [
          { name: 'Team Management', path: '/settings/team' },
          { name: 'Roles & Permissions', path: '/settings/roles' },
          { name: 'Events Management', path: '/settings/customEvents' },
          { name: 'Channel Management', path: '/settings/channels' },
          { name: 'Tasks', path: '/tasks' },
          { name: 'Audit Log', path: '/settings/auditLog' },
        ],
      },
      {
        name: 'Account',
        path: '/account',
        icon: User,
        children: [
          { name: 'Profile', path: '/account/profile' },
          { name: 'ChangePassword', path: '/account/changePassword' },
        ],
      },
      {
        name: 'Developer',
        path: '/developer',
        icon: Cpu,
        children: [
          { name: 'API Keys', path: '/developer/apiKeys' },
          { name: 'Webhooks', path: '/developer/webhooks' },
        ],
      },
    ],
  },
]

/**
 * @description 获取当前用户的菜单列表
 * 使用 Promise.resolve 直接返回数据，模拟极速响应
 */
export const getUserMenuListApi = (): Promise<{ data: MenuCategory[] }> => {
  return Promise.resolve({
    data: menuConfig,
  })
}
