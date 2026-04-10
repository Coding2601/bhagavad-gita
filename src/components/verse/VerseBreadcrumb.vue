<!-- Verse page trail: Home › Chapters › Chapter n › Verse v (chevron separators). -->
<template>
  <nav class="verse-breadcrumb" aria-label="Breadcrumb">
    <ol class="verse-breadcrumb__list">
      <li class="verse-breadcrumb__item">
        <RouterLink class="verse-breadcrumb__link" :to="{ name: 'home' }">Home</RouterLink>
      </li>
      <li class="verse-breadcrumb__sep" aria-hidden="true">
        <svg class="verse-breadcrumb__chevron" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M7.5 5L12.5 10L7.5 15"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </li>
      <li class="verse-breadcrumb__item">
        <RouterLink class="verse-breadcrumb__link" :to="{ name: 'grid' }">All Chapters</RouterLink>
      </li>
      <li class="verse-breadcrumb__sep" aria-hidden="true">
        <svg class="verse-breadcrumb__chevron" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M7.5 5L12.5 10L7.5 15"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </li>
      <li class="verse-breadcrumb__item verse-breadcrumb__item--current">
        <span aria-current="page">Chapter {{ chapter }}</span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  chapter: {
    type: Number,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.verse-breadcrumb {
  margin: 0 0 14px;
  padding: 0;
}

.verse-breadcrumb__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 8px;
  font-family: var(--font-sans, 'Inter', sans-serif);
  font-size: 0.8125rem;
}

.verse-breadcrumb__link {
  color: var(--color-primary, #0f3a8a);
  font-weight: 500;
  text-decoration: none;
  border-radius: 4px;
}

.verse-breadcrumb__link:hover {
  text-decoration: underline;
}

.verse-breadcrumb__sep {
  display: flex;
  align-items: center;
  color: #94a3b8;
  user-select: none;
}

.verse-breadcrumb__chevron {
  width: 1rem;
  height: 1rem;
  display: block;
  flex-shrink: 0;
  opacity: 0.85;
}

.verse-breadcrumb__item--current span {
  color: var(--verse-text, #2d2d2d);
  font-weight: 600;
}
</style>
