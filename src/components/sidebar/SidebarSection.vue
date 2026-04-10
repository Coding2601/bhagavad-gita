<!-- Grouped sidebar block with optional heading when expanded. -->
<template>
  <section class="sidebar-section">
    <h2 v-if="!collapsed">{{ title }}</h2>
    <slot />
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  collapsed: {
    type: Boolean,
    default: true,
  },
})
</script>

<style scoped lang="scss">
.sidebar-section {
  margin-top: var(--space-5);
}

.sidebar-section h2 {
  margin: 0 0 var(--space-2);
  color: #a0a9b8;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding-inline: var(--space-2);
}

@media (max-width: 920px) {
  .sidebar-section h2 {
    display: none;
  }
}
</style>
