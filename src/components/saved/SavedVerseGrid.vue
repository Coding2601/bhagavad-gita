<!-- Responsive grid of SavedVerseCard for current bookmarks or favorites tab. -->
<template>
  <section class="saved-grid">
    <SavedVerseCard
      v-for="item in items"
      :key="`${item.chapter}-${item.verse}`"
      :item="item"
      :mode="mode"
      @toggle="$emit('toggle', $event)"
      @view="$emit('view', $event)"
    />
  </section>
</template>

<script setup>
import SavedVerseCard from '@/components/saved/SavedVerseCard.vue'

defineProps({
  mode: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    required: true,
  },
})

defineEmits(['toggle', 'view'])
</script>

<style scoped lang="scss">
.saved-grid {
  display: grid;
  gap: var(--space-6);
  grid-template-columns: 1fr;
}

@media (min-width: 840px) {
  .saved-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
