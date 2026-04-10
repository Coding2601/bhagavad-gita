<!-- App navigation rail: brand, primary + learning sections, user card. -->
<template>
  <aside class="sidebar" :class="{ collapsed }">
    <SidebarHeader :collapsed="collapsed" @toggle-collapse="$emit('toggleCollapse')" />
    <SidebarNav
      :items="primaryItems"
      :active-item="activeItem"
      :collapsed="collapsed"
      @update:active-item="$emit('update:activeItem', $event)"
    />
    <UserProfileCard :collapsed="collapsed" />
  </aside>
</template>

<script setup>
/** Composes header, primary + learning nav sections, and profile / logout. */
import SidebarHeader from '@/components/sidebar/SidebarHeader.vue'
import SidebarNav from '@/components/sidebar/SidebarNav.vue'
import SidebarSection from '@/components/sidebar/SidebarSection.vue'
import UserProfileCard from '@/components/sidebar/UserProfileCard.vue'

defineProps({
  primaryItems: {
    type: Array,
    required: true,
  },
  learningItems: {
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

defineEmits(['update:activeItem', 'toggleCollapse'])
</script>

<style scoped lang="scss">
.sidebar {
  width: 260px;
  border-right: 1px solid #ebe9df;
  background: var(--color-sidebar);
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: var(--space-5) var(--space-3) var(--space-4);
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1), 
              padding 0.3s cubic-bezier(0.4, 0, 0.2, 1),
              transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: width, padding;
}

.sidebar.collapsed {
  width: 60px;
  padding-inline: var(--space-2);
}

@media (max-width: 920px) {
  .sidebar {
    width: 84px;
    padding-inline: var(--space-2);
    transition: width 0.25s ease, padding 0.25s ease, transform 0.25s ease;
  }
}

/* Smooth scrolling for navigation */
:deep(.sidebar-nav) {
  scroll-behavior: smooth;
}

:deep(.nav-item) {
  transition: background 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

:deep(.nav-item:hover) {
  transform: translateX(2px);
}

:deep(.nav-item.active) {
  transform: translateX(0);
}
</style>
