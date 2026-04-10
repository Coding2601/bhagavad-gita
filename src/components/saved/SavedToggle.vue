<!-- Pill toggle: Bookmarks vs Favorites on /saved. -->
<template>
  <div class="saved-toggle" role="tablist" aria-label="Saved items type">
    <button
      v-for="option in options"
      :key="option.id"
      class="saved-toggle__button"
      :class="{ 'saved-toggle__button--active': modelValue === option.id }"
      type="button"
      role="tab"
      :aria-selected="modelValue === option.id ? 'true' : 'false'"
      @click="$emit('update:modelValue', option.id)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: String,
    required: true,
  },
  options: {
    type: Array,
    required: true,
  },
})

defineEmits(['update:modelValue'])
</script>

<style scoped lang="scss">
.saved-toggle {
  display: inline-flex;
  border-radius: 999px;
  background: #eae4da;
  padding: 4px;
  gap: 2px;
  box-shadow: inset 0 1px 3px rgba(8, 24, 51, 0.1);
}

.saved-toggle__button {
  border: 0;
  background: transparent;
  color: #5b6470;
  font-weight: 500;
  font-size: 0.875rem;
  padding: 9px 18px;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.saved-toggle__button--active {
  background: #2b4266;
  color: #fff;
  box-shadow: 0 3px 10px rgba(43, 66, 102, 0.25);
}
</style>
