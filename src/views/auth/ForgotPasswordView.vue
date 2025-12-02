<template>
  <div class="form-container">
    <div v-if="!submitted">
      <div class="form-header">
        <h1 class="title">Forgot Password?</h1>
        <p class="subtitle">
          Enter your email and we'll send you instructions to reset your password.
        </p>
      </div>
      <el-form
        ref="formRef"
        :model="formData"
        :rules="formRules"
        label-position="top"
        @keyup.enter="handleSubmit"
      >
        <el-form-item label="Email Address" prop="email">
          <el-input v-model="formData.email" placeholder="Enter your email" size="large" />
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            class="submit-btn"
            size="large"
            :loading="isLoading"
            @click="handleSubmit"
          >
            Send Instructions
          </el-button>
        </el-form-item>
      </el-form>
      <div class="form-footer">
        <router-link :to="{ name: 'Login' }">
          <el-link type="primary" :underline="false">Back to Login</el-link>
        </router-link>
      </div>
    </div>
    <div v-else>
      <el-result icon="success" title="Check your email">
        <template #sub-title>
          <p>If an account with that email exists, we've sent a link to reset your password.</p>
        </template>
        <template #extra>
          <el-button type="primary" @click="router.push({ name: 'Login' })"
            >Back to Login</el-button
          >
        </template>
      </el-result>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { forgotPasswordApi } from '@/api/auth'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const formRef = ref<FormInstance>()
const isLoading = ref(false)
const submitted = ref(false)

const formData = reactive({ email: '' })
const formRules = reactive<FormRules>({
  email: [
    { required: true, message: 'Email is required', trigger: 'blur' },
    { type: 'email', message: 'Please enter a valid email', trigger: 'blur' },
  ],
})

const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) {
      isLoading.value = true
      try {
        await forgotPasswordApi(formData)
        submitted.value = true // Show the success message regardless of API success for security
      } catch (error) {
        // We still show the success message to prevent email enumeration attacks
        submitted.value = true
        console.error('Forgot password API failed:', error)
      } finally {
        isLoading.value = false
      }
    }
  })
}
</script>

<style scoped lang="scss">
@import '@/assets/scss/_variables.scss';
/* Reusing styles from Login/Register views */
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
.form-footer {
  margin-top: 1.5rem;
  text-align: center;
}
</style>
