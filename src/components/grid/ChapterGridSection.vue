<!-- Responsive grid of ChapterGridCard entries. -->
<template>
  <section class="chapter-grid">
    <ChapterGridCard v-for="chapter in chapters" :key="chapter.number" :chapter="chapter" />
  </section>
</template>

<script setup>
import ChapterGridCard from '@/components/grid/ChapterGridCard.vue'

defineProps({
  chapters: {
    type: Array,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.chapter-grid {
  display: grid;
  gap: var(--space-5);
  grid-template-columns: 1fr;
}

@media (min-width: 820px) {
  .chapter-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1220px) {
  .chapter-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
