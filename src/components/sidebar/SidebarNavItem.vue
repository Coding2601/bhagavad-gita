<!-- Single sidebar link or action row (icon + label, collapse-aware). -->
<template>
  <RouterLink
    v-if="item.to"
    class="nav-item"
    :class="{ active, collapsed }"
    :to="item.to"
  >
    <BaseIcon :name="item.icon" size="16" />
    <span v-if="!collapsed">{{ item.label }}</span>
  </RouterLink>

  <button
    v-else
    class="nav-item"
    :class="{ active, collapsed }"
    type="button"
    @click="$emit('click')"
  >
    <BaseIcon :name="item.icon" size="16" />
    <span v-if="!collapsed">{{ item.label }}</span>
  </button>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import BaseIcon from '@/components/ui/BaseIcon.vue'

defineProps({
  item: {
    type: Object,
    required: true,
  },
  active: {
    type: Boolean,
    default: false,
  },
  collapsed: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['click'])
</script>

<style scoped lang="scss">
.nav-item {
  width: 100%;
  border: 0;
  background: transparent;
  border-radius: var(--radius-md);
  padding: var(--space-3);
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: #263041;
  cursor: pointer;
  transition: background var(--transition-fast), 
              color var(--transition-fast),
              transform var(--transition-fast);
  font-family: var(--font-sans);
  text-decoration: none;
}

.nav-item:hover {
  background: rgba(15, 58, 138, 0.08);
  transform: translateX(2px);
}

.nav-item.active {
  background: var(--color-primary);
  color: #fff;
  transform: translateX(0);
}

.nav-item span {
  font-size: 15px;
  font-weight: 500;
  text-align: left;
  font-family: var(--font-sans);
}

.nav-item.collapsed {
  justify-content: center;
  padding-inline: var(--space-2);
}

@media (max-width: 920px) {
  .nav-item {
    justify-content: center;
    padding: var(--space-3) var(--space-2);
  }

  .nav-item span {
    display: none;
  }
}
</style>
