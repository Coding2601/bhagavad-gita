<!-- Semi-transparent overlay + message (e.g. verse save in progress). -->
<template>
  <div v-if="show" class="loading-overlay">
    <div class="loading-overlay__panel">
      <BaseSpinner size="lg" />
      <p class="loading-overlay__text">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import BaseSpinner from '@/components/ui/BaseSpinner.vue'

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  message: {
    type: String,
    default: 'Loading…',
  },
})
</script>

<style scoped lang="scss">
.loading-overlay {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(253, 249, 244, 0.78);
  backdrop-filter: blur(2px);
  border-radius: inherit;
}

.loading-overlay__panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-5);
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 8px 28px rgba(13, 39, 80, 0.08);
  border: 1px solid rgba(232, 236, 244, 0.9);
}

.loading-overlay__text {
  margin: 0;
  font-size: 0.92rem;
  color: var(--color-text-muted, #667085);
  font-family: var(--font-sans, 'Inter', sans-serif);
}
</style>
