<!-- Generic padded card surface with optional custom class / inline padding. -->
<template>
  <article class="base-card" :class="customClass" :style="cardStyle">
    <slot />
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  customClass: {
    type: String,
    default: '',
  },
  padding: {
    type: String,
    default: 'var(--space-4)',
  },
})

const cardStyle = computed(() => ({
  padding: props.padding,
}))
</script>

<style scoped lang="scss">
.base-card {
  border: 1px solid var(--color-border);
  background: var(--color-card);
  border-radius: var(--radius-md);
  box-shadow: 0 10px 30px var(--color-shadow);
}

.base-card:hover{
  cursor: pointer;
}
</style>
