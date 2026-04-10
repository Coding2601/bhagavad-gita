<!-- Lower verse panel: exegesis + verse navigation grid when counts available. -->
<template>
  <section class="verse-detail" aria-labelledby="verse-detail-heading">
    <div class="verse-detail__inner" :class="{ 'verse-detail__inner--full': !showNavGrid }">
      <VerseExegesisBlock :paragraphs="exegesis" :loading="loading" />
      <div v-if="showNavGrid" class="verse-detail__nav-wrap">
        <VerseNavigationGrid
          :chapter="chapter"
          :current-verse="currentVerse"
          :verse-count="verseCount"
          :total-chapters="totalChapters"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import VerseExegesisBlock from '@/components/verse/VerseExegesisBlock.vue'
import VerseNavigationGrid from '@/components/verse/VerseNavigationGrid.vue'

const props = defineProps({
  chapter: {
    type: Number,
    required: true,
  },
  currentVerse: {
    type: Number,
    required: true,
  },
  verseCount: {
    type: Number,
    required: true,
  },
  totalChapters: {
    type: Number,
    default: 18,
  },
  exegesis: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const showNavGrid = computed(() => {
  const count = Number(props.verseCount)
  return count > 0 && !Number.isNaN(count)
})
</script>

<style scoped lang="scss">
.verse-detail {
  background: var(--verse-card, #f6f3eb);
  border-radius: 18px;
  padding: 12px 12px 14px;
  width: 100%;
  box-sizing: border-box;
}

@media (min-width: 768px) {
  .verse-detail {
    padding: 14px 16px 16px;
  }
}

.verse-detail__inner {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  align-items: start;
}

@media (min-width: 1024px) {
  .verse-detail__inner {
    grid-template-columns: minmax(0, 1.4fr) minmax(260px, 300px);
    gap: 16px 20px;
    align-items: stretch;
  }
}

.verse-detail__nav-wrap {
  background: var(--verse-nav-panel, #f0ece4);
  border-radius: 14px;
  padding: 10px 10px 12px 12px;
  display: flex;
  flex-direction: column;
}

@media (min-width: 1024px) {
  .verse-detail__nav-wrap {
    justify-self: end;
    width: 100%;
    max-width: 300px;
    margin-left: auto;
    margin-right: 2px;
    padding: 12px 8px 12px 12px;
  }
}

.verse-detail__inner--full {
  grid-template-columns: 1fr !important;
}
</style>
