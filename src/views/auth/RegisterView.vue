<template>
  <div class="form-container">
    <!-- 3.2.1. 标题组 -->
    <div class="form-header">
      <h1 class="title">{{ t('register.title') }}</h1>
      <p class="subtitle">{{ t('register.subtitle') }}</p>
    </div>

    <!-- 表单字段组 -->
    <el-form
      ref="registerFormRef"
      :model="registerForm"
      :rules="registerRules"
      label-position="top"
      class="auth-form"
      @keyup.enter="handleRegister"
    >
      <el-form-item :label="t('register.labels.name')" prop="fullName">
        <el-input
          v-model="registerForm.fullName"
          :placeholder="t('register.placeholders.name')"
          size="large"
        />
      </el-form-item>

      <el-form-item :label="t('register.labels.email')" prop="workEmail">
        <el-input
          v-model="registerForm.workEmail"
          :placeholder="t('register.placeholders.email')"
          size="large"
        />
      </el-form-item>

      <el-form-item :label="t('register.labels.password')" prop="password">
        <el-input
          v-model="registerForm.password"
          type="password"
          :placeholder="t('register.placeholders.password')"
          show-password
          size="large"
        />
        <span class="form-item-help-text">{{ t('register.helpText.password') }}</span>
      </el-form-item>

      <!-- 协议勾选框 -->
      <el-form-item prop="agreeToTerms" class="agree-item">
        <el-checkbox v-model="registerForm.agreeToTerms">
          <span class="checkbox-label">
            By creating an account means you agree to the
            <el-link type="primary" :underline="false">Terms and Conditions</el-link>, and our
            <el-link type="primary" :underline="false">Privacy Policy</el-link>.
          </span>
        </el-checkbox>
      </el-form-item>

      <!-- 主注册按钮 -->
      <el-form-item>
        <el-button
          type="primary"
          class="submit-btn"
          size="large"
          :loading="isLoading"
          @click="handleRegister"
        >
          {{ t('common.register') }}
        </el-button>
      </el-form-item>
    </el-form>

    <!-- 分隔符/替代方案提示 -->
    <div class="sso-divider">
      <span>{{ t('register.ssoPrompt') }}</span>
    </div>

    <!-- 社交登录按钮组 -->
    <div class="sso-buttons">
      <!-- 在实际项目中应使用SVG图标组件 -->
      <el-button circle size="large"
        ><img src="@/assets/images/google.svg" alt="Google" class="sso-icon"
      /></el-button>
      <el-button circle size="large"
        ><img src="@/assets/images/apple.svg" alt="Apple" class="sso-icon"
      /></el-button>
      <el-button circle size="large"
        ><img src="@/assets/images/facebook.svg" alt="Facebook" class="sso-icon"
      /></el-button>
    </div>

    <div class="form-footer">
      <span>{{ t('register.footer') }}</span>
      <router-link :to="{ name: 'Login' }">
        <el-link type="primary" :underline="false">{{ t('common.login') }}</el-link>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useAuthForm } from '@/composables/useAuthForm'

const { t } = useI18n()
const { isLoading, registerForm, registerRules, registerFormRef, handleRegister } = useAuthForm()
</script>

<style scoped lang="scss">
@use '@/assets/scss/_variables.scss';

.form-container {
  width: 100%;
  max-width: 400px;
  background-color: #ffffff;
  padding: 2.5rem; // 适度内边距
  border-radius: 1rem; // 中等圆角
  // 柔和的阴影
  box-shadow:
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.form-header {
  text-align: center;
  margin-bottom: 2rem;
  .title {
    font-size: 1.875rem; // 大字号
    font-weight: 700; // 粗体
    color: #1f2937; // 深灰色
  }
  .subtitle {
    font-size: 1rem; // 中等字号
    color: #6b7280; // 中度灰色
    margin-top: 0.5rem;
  }
}

.auth-form {
  :deep(.el-form-item__label) {
    color: #374151;
    margin-bottom: 0.5rem !important;
    font-size: 0.875rem;
    font-weight: 500;
  }

  // 精确还原输入框样式
  :deep(.el-input__wrapper) {
    background-color: #ffffff;
    border: 1px solid #d1d5db; // 浅灰色边框
    border-radius: 0.5rem; // 圆角
    box-shadow: none;
    transition:
      border-color 0.2s,
      box-shadow 0.2s;

    &:hover {
      border-color: #9ca3af;
    }
  }

  :deep(.el-input.is-focus .el-input__wrapper) {
    border-color: variables.$primary-brand-color;
    box-shadow: 0 0 0 1px variables.$primary-brand-color;
  }

  .form-item-help-text {
    font-size: 0.875rem;
    color: #9ca3af; // 浅灰色
    margin-top: 0.5rem;
    display: block;
  }

  .agree-item {
    :deep(.el-checkbox__label) {
      white-space: normal;
      line-height: 1.5;
    }
    .checkbox-label {
      color: #6b7280;
      .el-link {
        // 确保链接颜色是品牌主蓝色
        color: variables.$primary-brand-color !important;
        font-weight: 500;
      }
    }
  }
}

.submit-btn {
  width: 100%; // 横跨整个容器
  background-color: variables.$primary-brand-color !important;
  border-color: variables.$primary-brand-color !important;
  color: #ffffff;
  font-weight: 600; // 粗体
  font-size: 1rem;
  padding: 1.25rem 0;
  border-radius: 0.5rem;
}

.checkbox-label .el-link {
  color: variables.$primary-brand-color !important;
}

.sso-divider {
  margin: 1.5rem 0;
  display: flex;
  align-items: center;
  color: #9ca3af; // 浅灰色

  &::before,
  &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid #e5e7eb;
  }

  span {
    padding: 0 1rem;
    font-size: 0.875rem;
  }
}

.sso-buttons {
  display: flex;
  justify-content: center;
  gap: 1.5rem;

  :deep(.el-button) {
    width: auto;
    min-width: 80px;
    height: 50px;
    border-radius: 0.5rem; // 方形带圆角
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    // 柔和阴影
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  }

  .sso-icon {
    width: 24px;
    height: 24px;
  }
}
</style>
