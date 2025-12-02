<template>
  <header class="app-header">
    <div class="header-left">
      <!-- Sidebar Toggle Button -->
      <el-button
        :icon="uiStore.isSidebarCollapsed ? Expand : Fold"
        text
        circle
        class="sidebar-toggle-btn"
        @click="uiStore.toggleSidebar"
      />
      <!-- 左侧搜索框 -->
      <div class="search-bar">
        <el-input placeholder="Search" :prefix-icon="Search" size="large">
          <template #append>
            <div class="shortcut">⌘ + F</div>
          </template>
        </el-input>
      </div>
    </div>

    <!-- 右侧操作区 -->
    <div class="action-bar">
      <!-- Tenant Switcher Dropdown -->
      <el-dropdown
        v-if="authStore.availableTenants.length > 1"
        trigger="click"
        @command="handleTenantSwitch"
      >
        <div class="tenant-switcher">
          <el-icon><OfficeBuilding /></el-icon>
          <span class="tenant-name">{{ authStore.activeTenant?.tenantName }}</span>
          <el-icon class="el-icon--right"><arrow-down /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item
              v-for="tenant in authStore.availableTenants"
              :key="tenant.tenantId"
              :command="tenant.tenantId"
              :disabled="tenant.tenantId === authStore.activeTenantId"
            >
              {{ tenant.tenantName }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <el-divider v-if="authStore.availableTenants.length > 1" direction="vertical" />

      <LanguageSwitcher />

      <el-divider direction="vertical" />

      <el-button-group>
        <el-button :icon="ChatDotRound" circle />
        <el-button :icon="Bell" circle />
        <el-button :icon="Microphone" circle />
        <el-button @click="uiStore.toggleAiAssistant" :icon="Cpu" circle />
      </el-button-group>

      <el-divider direction="vertical" />

      <el-dropdown trigger="click">
        <div class="user-profile">
          <el-avatar :size="40" :src="userAvatar" />
          <div class="user-info">
            <span class="user-name">{{ authStore.user?.fullName }}</span>
            <span class="user-role">{{ authStore.activeTenant?.role }}</span>
          </div>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="router.push({ name: 'AccountProfile' })">
              Profile
            </el-dropdown-item>
            <el-dropdown-item>Settings</el-dropdown-item>
            <el-dropdown-item divided @click="authStore.logout"> Log Out </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useUiStore } from '@/stores/uiStore'
import {
  OfficeBuilding,
  ArrowDown,
  Expand,
  Fold,
  Cpu,
  Search,
  Bell,
  ChatDotRound,
  Microphone,
} from '@element-plus/icons-vue'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'

const authStore = useAuthStore()
const uiStore = useUiStore()
const router = useRouter()

const userAvatar = computed(
  () => `https://api.dicebear.com/8.x/initials/svg?seed=${authStore.user?.fullName || 'User'}`,
)

const handleTenantSwitch = (tenantId: number) => {
  authStore.switchTenant(tenantId)
}
</script>

<style scoped lang="scss">
.app-header {
  height: 80px;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 0rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0; // 防止flex布局压缩头部
}

.header-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.sidebar-toggle-btn {
  font-size: 1.5rem;
  color: #6b7280;
}

.search-bar {
  width: 400px;
  .shortcut {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 12px;
    font-size: 12px;
    color: #6b7280;
    background-color: #f3f4f6;
    border-radius: 4px;
    height: 24px;
  }
}

.tenant-switcher {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  color: #374151;
  font-weight: 500;
  .tenant-name {
    max-width: 150px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

.action-bar {
  display: flex;
  align-items: center;
  gap: 1.5rem;

  .el-button-group .el-button {
    font-size: 1.25rem;
  }

  .el-divider--vertical {
    height: 24px;
  }
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  padding: 0.25rem;
}

.user-info {
  display: flex;
  flex-direction: column;
  .user-name {
    font-weight: 600;
    color: #1f2937;
  }
  .user-role {
    font-size: 0.875rem;
    color: #6b7280;
  }
}
</style>
