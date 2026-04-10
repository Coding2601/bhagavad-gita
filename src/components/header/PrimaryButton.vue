<!-- Header CTA (e.g. New Chat) with optional leading icon. -->
<template>
  <button class="primary-button" type="button">
    <BaseIcon v-if="icon" :name="icon" size="14" />
    <span>{{ label }}</span>
  </button>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'

defineProps({
  label: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: '',
  },
})
</script>

<style scoped lang="scss">
.primary-button {
  border: 0;
  height: 40px;
  border-radius: var(--radius-pill);
  background: var(--color-primary);
  color: #fff;
  font-weight: 600;
  padding: 0 var(--space-4);
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  box-shadow: 0 6px 16px rgba(15, 58, 138, 0.22);
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease;
}

.primary-button:hover {
  background: var(--color-primary-700);
  transform: translateY(-1px);
}
</style>
