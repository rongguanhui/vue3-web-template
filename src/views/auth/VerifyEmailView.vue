<template>
  <div class="verify-email-container">
    <!-- State: Verifying Token -->
    <div v-if="verificationStatus === 'verifying'" class="status-card">
      <el-result
        icon="info"
        :title="t('verifyEmail.verifyingTitle')"
        :sub-title="t('verifyEmail.verifyingSubtitle')"
      >
        <template #extra>
          <el-icon class="is-loading" :size="40"><Loading /></el-icon>
        </template>
      </el-result>
    </div>

    <!-- State: Verification Success -->
    <div v-else-if="verificationStatus === 'success'" class="status-card">
      <el-result
        icon="success"
        :title="t('verifyEmail.verificationSuccessTitle')"
        :sub-title="t('verifyEmail.verificationSuccessSubtitle')"
      >
        <template #extra>
          <el-button type="primary" size="large" @click="goToLogin">{{
            t('verifyEmail.goToLogin')
          }}</el-button>
        </template>
      </el-result>
    </div>

    <!-- State: Verification Failed -->
    <div v-else-if="verificationStatus === 'failed'" class="status-card">
      <el-result
        icon="error"
        :title="t('verifyEmail.verificationFailedTitle')"
        :sub-title="t('verifyEmail.verificationFailedSubtitle')"
      >
        <template #extra>
          <el-button type="primary" size="large" @click="handleResendVerification">{{
            t('verifyEmail.resendButton')
          }}</el-button>
        </template>
      </el-result>
    </div>

    <!-- State: Initial Prompt (No Token) -->
    <div v-else class="status-card">
      <el-result
        icon="info"
        :title="t('verifyEmail.title')"
        :sub-title="t('verifyEmail.subtitle', { email: userEmail })"
      >
        <template #extra>
          <p class="spam-text">{{ t('verifyEmail.checkYourSpam') }}</p>
          <el-button
            type="primary"
            size="large"
            @click="handleResendVerification"
            :loading="isResending"
            :disabled="cooldown > 0"
          >
            {{
              cooldown > 0
                ? t('verifyEmail.resendCooldown', { seconds: cooldown })
                : t('verifyEmail.resendButton')
            }}
          </el-button>
        </template>
      </el-result>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElResult } from 'element-plus'
import { Loading } from '@element-plus/icons-vue'
import { verifyEmailApi, resendVerificationApi } from '@/api/auth'

type VerificationStatus = 'prompt' | 'verifying' | 'success' | 'failed'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

const verificationStatus = ref<VerificationStatus>('prompt')
const isResending = ref(false)
const cooldown = ref(0)
const userEmail = ref(sessionStorage.getItem('user_email_for_verification') || 'your email')

const RESEND_COOLDOWN_SECONDS = 60

// --- Core Logic ---

/**
 * Attempts to verify the email using a token from the URL query parameters.
 */
const tryToVerifyToken = async () => {
  const token = route.query.token as string
  if (!token) {
    verificationStatus.value = 'prompt'
    return
  }

  verificationStatus.value = 'verifying'
  try {
    await verifyEmailApi({ token })
    verificationStatus.value = 'success'
    sessionStorage.removeItem('user_email_for_verification') // Clean up
  } catch (error) {
    console.error('Verification failed:', error)
    verificationStatus.value = 'failed'
  }
}

/**
 * Handles the click of the "Resend Email" button.
 */
const handleResendVerification = async () => {
  isResending.value = true
  try {
    await resendVerificationApi({ email: userEmail.value })
    ElMessage.success(t('verifyEmail.resendSuccess'))
    startCooldown()
  } catch (error) {
    console.error('Failed to resend verification:', error)
  } finally {
    isResending.value = false
  }
}

/**
 * Starts the cooldown timer to prevent spamming the resend button.
 */
const startCooldown = () => {
  cooldown.value = RESEND_COOLDOWN_SECONDS
  const interval = setInterval(() => {
    cooldown.value -= 1
    if (cooldown.value <= 0) {
      clearInterval(interval)
    }
  }, 1000)
}

const goToLogin = () => {
  router.push({ name: 'Login' })
}

// When the component mounts, check if there's a token in the URL.
onMounted(() => {
  tryToVerifyToken()
})
</script>

<style scoped lang="scss">
.verify-email-container {
  width: 100%;
  max-width: 600px;
}
.status-card {
  padding: 2rem;
}
.spam-text {
  color: #6b7280;
  margin-bottom: 1.5rem;
  font-size: 0.875rem;
}
</style>
