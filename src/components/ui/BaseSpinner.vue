<!-- Accessible CSS-only loading ring (sm / md / lg). -->
<template>
  <span class="spinner" :class="{ [`spinner--${size}`]: true }" role="status" aria-label="Loading">
    <span class="spinner__ring" />
  </span>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v),
  },
})
</script>

<style scoped lang="scss">
.spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.spinner__ring {
  width: 1.25em;
  height: 1.25em;
  border: 2px solid rgba(15, 58, 138, 0.15);
  border-top-color: var(--color-primary, #0f3a8a);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

.spinner--sm .spinner__ring {
  width: 14px;
  height: 14px;
  border-width: 2px;
}

.spinner--md .spinner__ring {
  width: 22px;
  height: 22px;
  border-width: 2px;
}

.spinner--lg .spinner__ring {
  width: 36px;
  height: 36px;
  border-width: 3px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
