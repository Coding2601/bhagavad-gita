<!-- Renders a list of SidebarNavItem for primary or learning links. -->
<template>
  <nav class="sidebar-nav">
    <SidebarNavItem
      v-for="item in items"
      :key="item.id"
      :item="item"
      :collapsed="collapsed"
      :active="activeItem === item.id"
      @click="$emit('update:activeItem', item.id)"
    />
  </nav>
</template>

<script setup>
import SidebarNavItem from '@/components/sidebar/SidebarNavItem.vue'

defineProps({
  items: {
    type: Array,
    required: true,
  },
  activeItem: {
    type: String,
    required: true,
  },
  collapsed: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['update:activeItem'])
</script>

<style scoped lang="scss">
.sidebar-nav {
  display: grid;
  gap: var(--space-1);
}
</style>
