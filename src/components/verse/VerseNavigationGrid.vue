<!-- Chapter-scoped grid of verse links + optional chapter pager. -->
<template>
  <div class="verse-nav">
    <div class="verse-nav__head">
      <h3 class="verse-nav__title">Verse Navigation</h3>
      <span class="verse-nav__meta">Chapter {{ chapter }} of {{ totalChapters }}</span>
    </div>
    <div class="verse-nav__scroll">
      <div class="verse-nav__grid">
        <RouterLink
          v-for="n in verseNumbers"
          :key="n"
          class="verse-nav__cell"
          :class="{ 'verse-nav__cell--active': n === currentVerse }"
          :to="{ name: routeName, params: { chapter: String(chapter), verse: String(n) } }"
        >
          {{ n }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ROUTES } from '@/utils/constants.js'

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
})

const routeName = ROUTES.VERSE

const verseNumbers = computed(() => {
  const out = []
  for (let i = 1; i <= props.verseCount; i += 1) out.push(i)
  return out
})
</script>

<style scoped lang="scss">
.verse-nav {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
}

.verse-nav__head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-2);
  margin-bottom: 8px;
  flex-shrink: 0;
}

.verse-nav__title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  color: var(--verse-text, #2d2d2d);
}

.verse-nav__meta {
  font-size: 0.8125rem;
  color: var(--verse-muted, #6b6b6b);
}

.verse-nav__scroll {
  flex: 1;
  min-height: 0;
  overflow: visible;
  padding: 0;
}

.verse-nav__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(2.5rem, 1fr));
  gap: 6px;
}

@media (min-width: 480px) {
  .verse-nav__grid {
    gap: 7px;
  }
}

.verse-nav__cell {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 2.4rem;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(8, 24, 51, 0.08);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--verse-muted, #6b6b6b);
  text-decoration: none;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}

.verse-nav__cell:hover {
  background: #f9fafb;
}

.verse-nav__cell--active {
  background: var(--verse-nav-active, #0a1931);
  color: #fff;
  box-shadow: 0 6px 14px rgba(10, 25, 49, 0.25);
}

.verse-nav__cell--active:hover {
  background: #0c1f3d;
  color: #fff;
}
</style>
