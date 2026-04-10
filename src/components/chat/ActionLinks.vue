<!-- Copy / Regenerate row under assistant messages. -->
<template>
  <div class="action-links">
    <button
      v-for="action in actions"
      :key="action.id"
      type="button"
      :disabled="disabledActions.includes(action.id)"
      @click="$emit('actionClick', action.id)"
    >
      <BaseIcon :name="action.icon" size="12" />
      <span>{{ action.label }}</span>
    </button>
  </div>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'

defineProps({
  actions: {
    type: Array,
    required: true,
  },
  disabledActions: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['actionClick'])
</script>

<style scoped lang="scss">
.action-links {
  margin-top: var(--space-2);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

button {
  border: 0;
  background: transparent;
  color: #8e9ab0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  cursor: pointer;
  border-radius: var(--radius-pill);
  padding: 4px 8px;
  transition: background 0.2s ease, color 0.2s ease;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button:hover {
  background: #f1f5fc;
  color: #5f6e87;
}

button:disabled:hover {
  background: transparent;
  color: #8e9ab0;
}
</style>
