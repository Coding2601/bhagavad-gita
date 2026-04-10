<!-- Decorative / future search field in header chrome. -->
<template>
  <div class="search-shell">
    <BaseIcon name="search" size="16" />
    <input :placeholder="placeholder" type="text" />
  </div>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'

defineProps({
  placeholder: {
    type: String,
    default: 'Search...',
  },
})
</script>

<style scoped lang="scss">
.search-shell {
  width: min(560px, 100%);
  border: 1px solid #edf1f7;
  border-radius: var(--radius-pill);
  background: #f9fbff;
  padding: 10px 14px;
  display: flex;
  gap: var(--space-2);
  align-items: center;
  color: #8b97aa;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-shell:focus-within {
  border-color: #c6d4f2;
  box-shadow: 0 0 0 3px rgba(15, 58, 138, 0.08);
}

.search-shell input {
  border: 0;
  outline: 0;
  width: 100%;
  background: transparent;
}
</style>
