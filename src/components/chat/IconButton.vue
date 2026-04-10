<!-- Square icon-only control (send, mic, etc.). -->
<template>
  <button class="icon-button" :class="variant" :disabled="disabled" type="button">
    <BaseIcon :name="icon" :size="size" />
  </button>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'

defineProps({
  icon: {
    type: String,
    required: true,
  },
  size: {
    type: [String, Number],
    default: 16,
  },
  variant: {
    type: String,
    default: 'ghost',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped lang="scss">
.icon-button {
  border: 0;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.icon-button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

.icon-button:hover {
  transform: translateY(-1px);
}

.ghost {
  background: transparent;
  color: #8e9bb0;
}

.ghost:hover {
  background: #f3f7fd;
  color: #70819b;
}

.primary {
  background: var(--color-primary);
  color: #fff;
}

.primary:hover {
  background: var(--color-primary-700);
}
</style>
