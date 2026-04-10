<!-- Title + subtitle above chapter grid. -->
<template>
  <section class="grid-intro">
    <h1 class="grid-intro__title">{{ title }}</h1>
    <p class="grid-intro__subtitle">{{ subtitle }}</p>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.grid-intro {
  margin-bottom: var(--space-8);
}

.grid-intro__title {
  margin: 0 0 var(--space-3);
  font-family: var(--font-serif);
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.12;
  color: #002046;
}

.grid-intro__subtitle {
  margin: 0;
  max-width: 42rem;
  color: #5a687c;
  font-size: 1rem;
  font-style: italic;
}
</style>
