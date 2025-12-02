<template>
  <div class="login-container">
    <div class="form-header">
      <h1 class="title">{{ $t('login.title') }}</h1>
      <p class="subtitle">{{ $t('login.subtitle') }}</p>
    </div>

    <el-form
      ref="loginFormRef"
      :model="loginForm"
      :rules="loginRules"
      label-position="top"
      class="auth-form"
      @keyup.enter="handleLogin"
    >
      <el-form-item :label="t('login.labels.email')" prop="workEmail">
        <el-input
          v-model="loginForm.workEmail"
          :placeholder="t('login.placeholders.email')"
          size="large"
        />
      </el-form-item>

      <el-form-item :label="t('login.labels.password')" prop="password">
        <el-input
          v-model="loginForm.password"
          type="password"
          :placeholder="t('login.placeholders.password')"
          show-password
          size="large"
        />
      </el-form-item>

      <!-- <div class="form-options">
        <el-form-item>
          <el-checkbox label="记住我" />
        </el-form-item>
        <router-link :to="{ name: 'ForgotPassword' }">
          <el-link type="primary" :underline="false">忘记密码?</el-link>
        </router-link>
      </div> -->

      <el-form-item>
        <el-button
          type="primary"
          class="submit-btn"
          size="large"
          :loading="isLoading"
          @click="handleLogin"
        >
          {{ t('common.login') }}
        </el-button>
      </el-form-item>
    </el-form>

    <div class="sso-divider">
      <span class="sso-divider__text">{{ t('login.ssoPrompt') }}</span>
    </div>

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
      <span>{{ t('login.footer') }}</span>
      <router-link :to="{ name: 'Register' }">
        <el-link type="primary" :underline="false">{{ t('login.registerNow') }}</el-link>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthForm } from '@/composables/useAuthForm'
import { useI18n } from 'vue-i18n'

const { isLoading, loginForm, loginRules, loginFormRef, handleLogin } = useAuthForm()
const { t } = useI18n()
</script>

<style scoped lang="scss">
@use '@/assets/scss/_variables.scss';

// 大部分样式与注册页共享，实际项目中可抽离为公共认证样式文件
.login-container {
  width: 100%;
  max-width: 420px;
}

.form-header {
  margin-bottom: 32px;
  text-align: left;
  .title {
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .subtitle {
    font-size: 16px;
    color: variables.$text-secondary-color;
    line-height: 1.5;
  }
}

.auth-form {
  .el-form-item {
    margin-bottom: 24px;
  }
  :deep(.el-form-item__label) {
    font-weight: 500;
    margin-bottom: 8px !important;
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  .el-form-item {
    margin-bottom: 0;
  }
}

.submit-btn {
  width: 100%;
  font-weight: 600;
  font-size: 16px;
}

.sso-divider {
  margin: 32px 0;
  display: flex;
  align-items: center;
  text-align: center;
  color: variables.$text-secondary-color;

  &::before,
  &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid variables.$border-color;
  }

  &__text {
    padding: 0 16px;
    font-size: 14px;
  }
}

.sso-buttons {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 32px;

  .sso-icon {
    width: 20px;
    height: 20px;
  }
}

.form-footer {
  text-align: center;
  color: variables.$text-secondary-color;
  span {
    margin-right: 8px;
  }
  .el-link {
    font-weight: 500;
  }
}
</style>
