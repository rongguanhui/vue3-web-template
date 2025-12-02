<template>
  <div class="left-panel-bg">
    <!-- 这个伪元素将创建巨大的白色形状 -->
    <div class="brand-container">
      <div class="content">
        <!-- 品牌Logo -->
        <div class="brand-logo">
          <img :src="LogoUrl" alt="Rongai Operation Platform" class="logo-icon" />
          <span class="logo-text">Rongai Operation Platform</span>
        </div>

        <AppIntroCarousel />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppIntroCarousel from './AppIntroCarousel.vue'
import LogoUrl from '@/assets/images/logo.png'
</script>

<style scoped lang="scss">
.left-panel-bg {
  flex-basis: 45%; // 精确控制宽度
  background-color: #4f46e5; // 品牌主蓝色
  padding: 5rem 0rem 5rem 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.brand-container {
  width: 100%;
  height: 100%;
  background-color: #ffffff;
  // **核心：实现左侧圆角，右侧直角**
  border-top-left-radius: 2rem;
  border-bottom-left-radius: 2rem;
  padding: 3rem;
  display: flex;
  justify-content: center;
}

.content {
  width: 100%;
  max-width: 600px;
  display: flex;
  flex-direction: column;

  justify-content: center; // 垂直居中
  align-items: center; // 水平居中
}

.brand-logo {
  display: flex;
  align-items: center;
  margin-bottom: 4rem;

  .logo-icon {
    width: 60px;
    height: 60px;
    margin-right: 0.75rem;
  }
  .logo-text {
    font-size: 1.75rem;
    font-weight: 700;
    color: #374151;
  }
}
</style>
