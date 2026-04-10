<!-- Single saved verse card; icon follows tab mode (bookmark vs favorite). -->
<template>
  <article class="saved-card">
    <header class="saved-card__top">
      <span class="saved-card__chapter">Chapter {{ item.chapter }}</span>
      <button
        class="saved-card__icon-btn"
        type="button"
        :aria-label="actionLabel"
        @click="handleIconClick"
      >
        <svg
          v-if="mode === 'favorites'"
          class="saved-card__icon saved-card__icon--heart"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
        <svg
          v-else
          class="saved-card__icon saved-card__icon--bookmark"
          viewBox="0 0 20 20"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M5 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14l-5-2.5L5 18V4z" />
        </svg>
      </button>
    </header>

    <h3 class="saved-card__title">Verse {{ item.verse }}</h3>
    <p class="saved-card__sanskrit">{{ item.sanskrit }}</p>
    <p class="saved-card__meaning">{{ item.meaning }}</p>

    <a href="#" class="saved-card__link" @click.prevent="handleViewVerse">
      View Verse
      <span aria-hidden="true">→</span>
    </a>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBookmarks } from '@/composables/useBookmarks.js'
import { ROUTES } from '@/utils/constants.js'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  mode: {
    type: String,
    required: true,
    validator: (value) => ['bookmarks', 'favorites'].includes(value),
  },
})

const emit = defineEmits(['toggle', 'view'])

const router = useRouter()
const { toggleBookmarkToFavorite, toggleFavorite, parseChapterVerseFromItem } = useBookmarks()

const actionLabel = computed(() => {
  if (props.mode === 'favorites') {
    return 'Remove from favorites'
  }
  return 'Move to favorites'
})

async function handleIconClick() {
  try {
    if (props.mode === 'bookmarks') {
      const result = await toggleBookmarkToFavorite(props.item)
      emit('toggle', { item: props.item, ...result })
    } else {
      const { ch, v } = parseChapterVerseFromItem(props.item)
      await toggleFavorite(ch, v)
      emit('toggle', { item: props.item })
    }
  } catch {
    alert('We could not update your saved items. Please try again.')
  }
}

function handleViewVerse() {
  const { ch, v } = parseChapterVerseFromItem(props.item)
  router.push({
    name: ROUTES.VERSE,
    params: { chapter: String(ch), verse: String(v) },
  })
  emit('view', props.item)
}
</script>

<style scoped lang="scss">
.saved-card {
  display: flex;
  flex-direction: column;
  padding: 24px;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 3px 12px rgba(8, 24, 51, 0.06);
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.saved-card:hover {
  box-shadow: 0 14px 30px rgba(8, 24, 51, 0.1);
  transform: translateY(-2px);
}

.saved-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-3);
}

.saved-card__chapter {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #9ca5b3;
  font-weight: 600;
}

.saved-card__icon-btn {
  border: 0;
  background: transparent;
  color: #2b4266;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease;
}

.saved-card__icon-btn:hover {
  background: rgba(43, 66, 102, 0.08);
  transform: scale(1.1);
}

.saved-card__icon-btn:active {
  transform: scale(0.95);
}

.saved-card__icon {
  width: 20px;
  height: 20px;
}

.saved-card__icon--heart {
  color: #e11d48;
}

.saved-card__icon--bookmark {
  color: #2b4266;
}

.saved-card__title {
  margin: 0 0 10px;
  font-size: 1.32rem;
  font-family: var(--font-serif);
  color: var(--color-text);
}

.saved-card__sanskrit {
  margin: 0 0 12px;
  color: #232c39;
  font-family: var(--font-serif);
  font-style: italic;
  line-height: 1.55;
}

.saved-card__meaning {
  margin: 0 0 18px;
  color: #5f6875;
  font-size: 0.92rem;
  line-height: 1.6;
}

.saved-card__link {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #2b4266;
  font-weight: 600;
  font-size: 0.9rem;
  transition: color 0.2s ease;
}

.saved-card__link:hover {
  color: var(--color-primary);
}
</style>
