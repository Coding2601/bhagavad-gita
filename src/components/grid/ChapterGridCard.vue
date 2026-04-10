<!-- Link card for one chapter (opens first verse by default). -->
<template>
  <RouterLink
    class="chapter-card"
    :to="{ name: 'verse', params: { chapter: String(chapter.number), verse: '1' } }"
  >
    <header class="chapter-card__header">
      <span class="chapter-card__number">{{ chapter.number.toString().padStart(2, '0') }}</span>
      <span class="chapter-card__arrow" aria-hidden="true">→</span>
    </header>
    <p class="chapter-card__sanskrit">{{ chapter.sanskrit }}</p>
    <h3 class="chapter-card__title">{{ chapter.title }}</h3>
    <p class="chapter-card__summary">{{ chapter.summary }}</p>
    <footer class="chapter-card__meta">
      <span>{{ chapter.verses }} Verses</span>
      <span>{{ chapter.theme }}</span>
    </footer>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  chapter: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.chapter-card {
  display: flex;
  flex-direction: column;
  padding: 22px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid #eef2f6;
  box-shadow: 0 4px 12px rgba(8, 24, 51, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}

.chapter-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 26px rgba(8, 24, 51, 0.1);
}

.chapter-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chapter-card__number {
  font-family: var(--font-serif);
  font-size: 1.75rem;
  color: #d2d8e2;
}

.chapter-card__arrow {
  color: #9fa9ba;
  font-size: 1rem;
}

.chapter-card__sanskrit {
  margin: 10px 0 0;
  color: #97a1b1;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  font-size: 0.7rem;
  font-weight: 600;
}

.chapter-card__title {
  margin: 6px 0 0;
  color: #002046;
  font-family: var(--font-serif);
  font-size: 1.3rem;
  line-height: 1.25;
}

.chapter-card__summary {
  margin: var(--space-3) 0 0;
  color: #5c687a;
  font-size: 0.92rem;
  line-height: 1.52;
}

.chapter-card__meta {
  margin-top: var(--space-4);
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  color: #9aa4b4;
  font-size: 0.78rem;
}
</style>
