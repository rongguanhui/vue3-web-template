<template>
  <div class="auth-layout-two-column">
    <!--Add the language switcher -->
    <div class="language-switcher-container">
      <LanguageSwitcher theme="dark" />
    </div>

    <AuthLeft />

    <div class="right-panel-bg">
      <div class="right-container">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AuthLeft from '@/layout/components/AuthLeft.vue'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
</script>

<style scoped lang="scss">
@use '@/assets/scss/variables';

.auth-layout-two-column {
  display: flex;
  min-height: 100vh;
  width: 100%;
}

.language-switcher-container {
  position: absolute;
  top: 1rem;
  right: 2rem;
  z-index: 10;
}

.right-panel-bg {
  flex-basis: 55%;
  background-color: #f9fafb;
  padding: 5rem 2rem 5rem 0rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.right-container {
  width: 100%;
  height: 100%;
  background-color: #ffffff;
  // **核心：实现左侧圆角，右侧直角**
  border-top-right-radius: 2rem;
  border-bottom-right-radius: 2rem;
  padding: 3rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
