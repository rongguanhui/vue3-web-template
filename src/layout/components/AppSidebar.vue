<template>
  <aside class="app-sidebar" :class="{ 'is-collapsed': uiStore.isSidebarCollapsed }">
    <div class="sidebar-header">
      <img :src="LogoUrl" alt="Rongai Operation Platform" class="logo" />
      <span v-if="!uiStore.isSidebarCollapsed" class="brand-name">Rongai Operation Platform</span>
    </div>

    <!-- 菜单 -->
    <el-menu
      :default-active="$route.path"
      class="sidebar-menu"
      router
      :collapse="uiStore.isSidebarCollapsed"
    >
      <div v-for="group in menuList" :key="group.title" class="menu-group">
        <h3 v-if="!uiStore.isSidebarCollapsed" class="group-title">{{ group.title }}</h3>
        <template v-for="item in group.items" :key="item.path">
          <!-- 带子菜单的项 -->
          <el-sub-menu v-if="item.children" :index="item.path">
            <template #title>
              <el-icon><component :is="item.icon" /></el-icon>
              <span v-if="!uiStore.isSidebarCollapsed">{{ item.name }}</span>
            </template>
            <el-menu-item v-for="child in item.children" :key="child.path" :index="child.path">
              {{ child.name }}
            </el-menu-item>
          </el-sub-menu>
          <!-- 不带子菜单的项 -->
          <el-menu-item v-else :index="item.path">
            <el-icon><component :is="item.icon" /></el-icon>
            <template #title>{{ item.name }}</template>
          </el-menu-item>
        </template>
      </div>
    </el-menu>
  </aside>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getUserMenuListApi, type MenuCategory } from '@/api/menu'
import { useUiStore } from '@/stores/uiStore'

import LogoUrl from '@/assets/images/logo.png'

const uiStore = useUiStore()
const menuList = ref<MenuCategory[]>([])

onMounted(async () => {
  const res = await getUserMenuListApi()
  menuList.value = res.data
})
</script>

<style scoped lang="scss">
@use '@/assets/scss/_variables.scss';

.app-sidebar {
  background-color: #ffffff;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease; // 保留宽度变化的动画
  // Allow the sidebar itself to scroll if the content is too long.
  height: 100vh; // Ensure it's constrained to the viewport height
  overflow-y: auto;
}

.sidebar-header {
  display: flex;
  align-items: center;
  padding: 1rem;
  height: 80px; // 与 AppHeader 高度对齐
  box-sizing: border-box;
  flex-shrink: 0;

  .logo {
    height: 32px;
    width: 32px;
    margin-right: 0.75rem;
  }
  .brand-name {
    font-size: 1rem;
    font-weight: 600;
    color: #1f2937;
  }
}

.sidebar-menu {
  border-right: none;
  // The menu itself should not grow beyond its content.
  // The parent <aside> will handle the scrolling.
  flex-grow: 0;
  flex-shrink: 0;

  // 使用官方示例的样式来控制展开时的宽度
  &:not(.el-menu--collapse) {
    width: 280px;
    padding: 0 1rem 1rem 1rem;
    box-sizing: border-box;
  }

  .menu-group {
    margin-bottom: 1rem;
  }

  .group-title {
    font-size: 0.75rem;
    font-weight: 600;
    color: #6b7280;
    text-transform: uppercase;
    margin: 1rem 0 0.5rem 0;
  }

  // 深度定制 Element Plus 菜单项样式
  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    height: 32px;
    line-height: 32px;
    border-radius: 0.5rem;
    color: #374151;
    font-weight: 500;

    &:hover {
      background-color: #f3f4f6; // 悬停背景色
    }
  }

  // **核心：激活菜单项的样式**
  :deep(.el-menu-item.is-active) {
    background-color: #eef2ff; // 激活背景色 (淡紫色)
    color: variables.$primary-brand-color; // 激活文字颜色 (品牌主蓝色)
    font-weight: 600;
  }
}
</style>
