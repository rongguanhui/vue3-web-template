<template>
  <div class="dashboard-view"></div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-title {
  font-size: 1.875rem;
  font-weight: 600;
}

.dashboard-content {
  position: relative; // Needed for v-loading to work correctly
  min-height: 400px; // Prevent layout collapse while loading
}

.placeholder-content {
  display: grid;
  place-items: center;
  height: 100%;
  color: #9ca3af;
  font-family: monospace;
}

// Add styles for vue-grid-layout if needed, e.g., for the placeholder
:deep(.vgl-item--placeholder) {
  background-color: rgba(79, 70, 229, 0.1);
  border-radius: 0.75rem;
}

:deep(.vue-grid-item) {
  touch-action: none;
}
</style>
