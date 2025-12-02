<template>
  <div class="form-container">
    <div class="form-header">
      <h1 class="title">Set New Password</h1>
      <p class="subtitle">Please enter your new password below.</p>
    </div>
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-position="top"
      @keyup.enter="handleSubmit"
    >
      <el-form-item label="New Password" prop="newPassword">
        <el-input v-model="formData.newPassword" type="password" show-password size="large" />
      </el-form-item>
      <el-form-item label="Confirm New Password" prop="confirmPassword">
        <el-input v-model="formData.confirmPassword" type="password" show-password size="large" />
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          class="submit-btn"
          size="large"
          :loading="isLoading"
          @click="handleSubmit"
        >
          Reset Password
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { resetPasswordApi } from '@/api/auth'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const route = useRoute()
const router = useRouter()
const formRef = ref<FormInstance>()
const isLoading = ref(false)
const token = ref<string | null>(null)

const formData = reactive({
  newPassword: '',
  confirmPassword: '',
})

const validatePassConfirm = (rule: any, value: any, callback: any) => {
  if (value !== formData.newPassword) {
    callback(new Error("Passwords don't match!"))
  } else {
    callback()
  }
}

const formRules = reactive<FormRules>({
  newPassword: [{ required: true, message: 'New password is required', trigger: 'blur', min: 8 }],
  confirmPassword: [{ required: true, validator: validatePassConfirm, trigger: 'blur' }],
})

onMounted(() => {
  const routeToken = route.query.token as string
  if (!routeToken) {
    ElMessage.error('Invalid or missing password reset token.')
    router.push({ name: 'Login' })
  } else {
    token.value = routeToken
  }
})

const handleSubmit = async () => {
  if (!formRef.value || !token.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) {
      isLoading.value = true
      try {
        await resetPasswordApi({
          token: token.value,
          newPassword: formData.newPassword,
        })
        ElMessage.success('Your password has been reset successfully. Please log in.')
        router.push({ name: 'Login' })
      } catch (error) {
        console.error('Reset password API failed:', error)
      } finally {
        isLoading.value = false
      }
    }
  })
}
</script>

<style scoped lang="scss">
/* Reusing styles from other auth views */
.form-container {
  width: 100%;
  max-width: 420px;
}
.form-header {
  margin-bottom: 2rem;
}
.title {
  font-size: 1.875rem;
  font-weight: 600;
}
.subtitle {
  color: #6b7280;
  margin-top: 0.5rem;
}
.submit-btn {
  width: 100%;
}
</style>
