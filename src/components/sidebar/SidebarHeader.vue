<!-- Collapse toggle + brand row at top of sidebar. -->
<template>
  <div class="sidebar-header">
    <button class="collapse-btn" type="button" @click="$emit('toggleCollapse')">
      <BaseIcon :name="collapsed ? 'arrow-right' : 'arrow-left'" size="14" />
    </button>
  </div>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'

defineProps({
  collapsed: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['toggleCollapse'])
</script>

<style scoped lang="scss">
.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-6);
  padding-inline: var(--space-2);
}

.collapse-btn {
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 8px;
  background: #edf3ff;
  color: var(--color-primary);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.2s ease;
}

.collapse-btn:hover {
  background: #dfe9fb;
}
</style>