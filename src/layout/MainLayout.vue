<template>
  <div class="main-layout" :class="{ 'sidebar-collapsed': uiStore.isSidebarCollapsed }">
    <!-- 侧边栏 -->
    <AppSidebar />

    <!-- 主内容区 -->
    <main class="main-content-wrapper">
      <!-- 顶部信息栏 -->
      <AppHeader />

      <!-- 页面内容 -->
      <div class="page-content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useUiStore } from '@/stores/uiStore'
// 引入子组件
import AppSidebar from './components/AppSidebar.vue'
import AppHeader from './components/AppHeader.vue'

const uiStore = useUiStore()
</script>

<style scoped lang="scss">
@use '@/assets/scss/_variables.scss';

.main-layout {
  display: flex;
  height: 100vh;
  background-color: #f8f9fa;
}

.main-content-wrapper {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto; // 使得主内容区可以独立滚动
}

.page-content {
  padding: 2rem;
  flex-grow: 1;
}

// 简单的路由切换动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.ai-assistant-floater {
  position: fixed; // Floats above everything
  top: 80px;
  right: 2px;
  z-index: 1000;
}

/* Transition styles for the AI Assistant */
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}
.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
</style>
