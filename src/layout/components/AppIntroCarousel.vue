<template>
  <div class="intro-carousel-wrapper">
    <el-carousel height="100%" arrow="never" indicator-position="outside" :interval="5000">
      <el-carousel-item v-for="item in carouselItems" :key="item.title">
        <div class="carousel-item-content">
          <img :src="item.image" :alt="item.title" class="carousel-image" />
          <h2 class="carousel-title">{{ item.title }}</h2>
          <p class="carousel-subtitle">{{ item.subtitle }}</p>
        </div>
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import imageUrl from '@/assets/images/illustrations.png'

interface CarouselItem {
  image: string
  title: string
  subtitle: string
}

// 定义轮播内容。图片应放置在 public 目录下。
const carouselItems = ref<CarouselItem[]>([
  {
    image: imageUrl, // 示例图片路径
    title: 'Engage Your Customers',
    subtitle: 'Build lasting relationships with a powerful, flexible points and tiers system.',
  },
  {
    image: imageUrl, // 示例图片路径
    title: 'Drive Repeat Sales',
    subtitle: 'Create compelling rewards and campaigns that keep your members coming back.',
  },
  {
    image: imageUrl, // 示例图片路径
    title: 'Gain Actionable Insights',
    subtitle:
      'Understand your members deeply with our integrated analytics and AI-powered reports.',
  },
])
</script>

<style scoped lang="scss">
@use '@/assets/scss/_variables.scss';

.intro-carousel-wrapper {
  width: 70%;
  height: 80%;
  max-width: 500px; // 添加一个最大宽度防止在超大屏幕上过宽

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}

:deep(.el-carousel) {
  height: 100%;
  width: 100%;
}

.carousel-item-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 1rem;
}

.carousel-image {
  max-width: 80%;
  max-height: 50%;
  object-fit: contain;
  margin-bottom: 2rem;
}

.carousel-title {
  font-size: 1.75rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 1rem;
}

.carousel-subtitle {
  font-size: 1rem;
  color: #6b7280;
  line-height: 1.6;
}

/* **核心：深度定制 Carousel 指示器样式** */
:deep(.el-carousel__indicators) {
  position: static;
  margin-top: 2rem;

  .el-carousel__indicator {
    padding: 0 4px;

    .el-carousel__button {
      height: 6px;
      width: 2rem; // 指示器默认宽度
      border-radius: 3px;
      background-color: #e5e7eb; // 指示器默认颜色 (浅灰)
      opacity: 1;
      transition: width 0.3s ease;
    }

    &.is-active .el-carousel__button {
      width: 4rem; // 激活状态的宽度
      background-color: variables.$primary-brand-color; // 激活状态的颜色 (品牌主蓝)
    }
  }
}
</style>
