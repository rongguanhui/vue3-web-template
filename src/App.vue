<template>
  <el-config-provider :locale="zhCn">
    <router-view />
  </el-config-provider>
</template>

<script setup lang="ts">
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { useKeydownListener } from '@/composables/useKeydownListener'
import { useUiStore } from '@/stores/uiStore'
import { useAuthStore } from '@/stores/authStore'

const uiStore = useUiStore()
const authStore = useAuthStore()

/**
 * @description Handles the global keydown event for shortcuts.
 * @param event The KeyboardEvent object.
 */
const handleKeydown = (event: KeyboardEvent) => {
  // Check if the user is authenticated before allowing shortcuts
  if (!authStore.isAuthenticated) {
    return
  }

  // Check for Ctrl+K (on Windows/Linux) or Cmd+K (on macOS)
  if ((event.ctrlKey || event.metaKey) && event.key === 'i') {
    event.preventDefault() // Prevent the browser's default find action
    //uiStore.toggleAiAssistant() // Toggle the AI assistant visibility
  }
}

// Activate the global listener
useKeydownListener(handleKeydown)
</script>

<style lang="scss">
// App.vue 通常用于定义最顶层的、全局性的样式
// 更具体的样式应在 @/assets/scss/index.scss 中定义

#app {
  // 确保应用至少占据整个视口的高度
  min-height: 100vh;
  // 如果需要，可以设置一个 flex 容器来控制整体布局
  // display: flex;
  // flex-direction: column;
}
</style>
