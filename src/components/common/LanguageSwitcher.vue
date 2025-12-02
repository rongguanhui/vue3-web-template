<template>
  <el-dropdown trigger="click" @command="handleLanguageChange">
    <div class="language-switcher">
      <el-image :src="GlobalIcon" class="el-icon" />
      <span class="current-locale-name">{{ currentLanguageName }}</span>
      <el-icon class="arrow-down"><arrow-down /></el-icon>
    </div>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item
          v-for="lang in availableLocales"
          :key="lang.code"
          :command="lang.code"
          :disabled="currentLocale === lang.code"
        >
          {{ lang.name }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { setLocale } from '@/locales'
import GlobalIcon from '@/assets/images/global.svg'
import { ArrowDown } from '@element-plus/icons-vue'

defineProps<{
  theme?: 'light' | 'dark'
}>()

const { locale } = useI18n()

const availableLocales = [
  { code: 'en', name: 'English' },
  { code: 'zh-CN', name: '中文' },
]

const currentLocale = computed(() => locale.value)
const currentLanguageName = computed(() => {
  return availableLocales.find((lang) => lang.code === currentLocale.value)?.name || 'Language'
})

const handleLanguageChange = (newLocale: 'en' | 'zh-CN') => {
  setLocale(newLocale)
  // Optionally, you could force a page reload if some components don't update dynamically
  // window.location.reload();
}
</script>

<style scoped lang="scss">
.language-switcher {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  height: 100%;
  padding: 0 1rem;
  color: #6b7280; // Softer color to match the reference
  font-size: 0.875rem;

  &.theme-light,
  &:host {
    // Default to light theme
    color: #6b7280;
    &:hover {
      color: #1f2937;
    }
  }

  &.theme-dark {
    // Dark theme for the auth page
    color: rgba(255, 255, 255, 0.8);
    &:hover {
      color: #ffffff;
    }
  }

  .el-icon {
    font-size: 1rem;
  }

  .current-locale-name {
    font-weight: 500;
  }

  .arrow-down {
    font-size: 0.875rem;
  }
}
</style>
