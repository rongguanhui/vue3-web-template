<template>
  <div class="widget-card">
    <div v-if="title" class="card-header">
      <h3 class="title">{{ title }}</h3>
      <!-- Slot for action icons like settings or filters -->
      <div class="actions">
        <slot name="actions"></slot>
      </div>
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title?: string
}

defineProps<Props>()
</script>

<style scoped lang="scss">
.widget-card {
  background-color: #ffffff;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  height: 100%; // Important for the grid layout
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-shrink: 0;

  .title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1f2937;
  }
}

.card-body {
  flex-grow: 1;
  min-height: 0; // Fixes flexbox overflow issues with charts
}
</style>
