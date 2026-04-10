<!-- Verse title line, Sanskrit / English sections, illustration, bookmark & favorite actions. -->
<template>
  <section class="verse-hero" aria-labelledby="verse-heading">
    <div class="verse-hero__main">
      <div class="verse-hero__actions">
        <button
          type="button"
          class="verse-hero__icon-btn"
          :class="{ 'verse-hero__icon-btn--on': bookmarked }"
          aria-label="Bookmark verse"
          :aria-pressed="bookmarked ? 'true' : 'false'"
          :disabled="contentBusy"
          @click="$emit('toggle-bookmark')"
        >
          <svg v-if="bookmarked" class="verse-hero__svg" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M17 3H7a2 2 0 0 0-2 2v16l7-3 7 3V5a2 2 0 0 0-2-2Z"
            />
          </svg>
          <svg v-else class="verse-hero__svg" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
              d="M6 4h12a1 1 0 0 1 1 1v15l-7-3-7 3V5a1 1 0 0 1 1-1Z"
            />
          </svg>
        </button>
        <button
          type="button"
          class="verse-hero__icon-btn"
          :class="{ 'verse-hero__icon-btn--on': favorited }"
          aria-label="Favorite verse"
          :aria-pressed="favorited ? 'true' : 'false'"
          :disabled="contentBusy"
          @click="$emit('toggle-favorite')"
        >
          <svg v-if="favorited" class="verse-hero__svg" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z"
            />
          </svg>
          <svg v-else class="verse-hero__svg" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linejoin="round"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z"
            />
          </svg>
        </button>
      </div>

      <h1 id="verse-heading" class="verse-hero__title-line">
        <template v-if="loading">
          <span class="verse-hero__skeleton verse-hero__skeleton--title" aria-hidden="true" />
        </template>
        <template v-else>{{ verseTitleLine }}</template>
      </h1>

      <template v-if="loading">
        <div class="verse-hero__section">
          <h2 class="verse-hero__section-title">Sanskrit</h2>
          <div class="verse-hero__skeleton-group" aria-hidden="true">
            <span class="verse-hero__skeleton verse-hero__skeleton--line verse-hero__skeleton--lg" />
            <span class="verse-hero__skeleton verse-hero__skeleton--line verse-hero__skeleton--md" />
            <span class="verse-hero__skeleton verse-hero__skeleton--line verse-hero__skeleton--sm" />
          </div>
        </div>
        <div class="verse-hero__section">
          <h2 class="verse-hero__section-title">English translation</h2>
          <div class="verse-hero__skeleton-group" aria-hidden="true">
            <span class="verse-hero__skeleton verse-hero__skeleton--line verse-hero__skeleton--full" />
            <span class="verse-hero__skeleton verse-hero__skeleton--line verse-hero__skeleton--wide" />
            <span class="verse-hero__skeleton verse-hero__skeleton--line verse-hero__skeleton--mid" />
          </div>
        </div>
      </template>
      <template v-else>
        <div class="verse-hero__section">
          <h2 id="verse-sanskrit-heading" class="verse-hero__section-title">Sanskrit</h2>
          <div class="verse-hero__sanskrit" lang="sa" aria-labelledby="verse-sanskrit-heading">
            <p v-for="(line, idx) in sanskritLines" :key="idx">{{ line }}</p>
          </div>
        </div>
        <div class="verse-hero__section">
          <h2 id="verse-translation-heading" class="verse-hero__section-title">English translation</h2>
          <p class="verse-hero__translation" aria-labelledby="verse-translation-heading">
            {{ translation }}
          </p>
        </div>
      </template>
    </div>
    <aside class="verse-hero__aside" aria-label="Illustration and concept">
      <div class="verse-hero__figure">
        <div v-if="loading" class="verse-hero__img-placeholder" aria-hidden="true" />
        <img
          v-else
          class="verse-hero__img"
          :src="illustrationSrc"
          :alt="illustrationAlt || 'Chapter illustration'"
          width="300"
          height="375"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div class="verse-hero__concept">
        <p class="verse-hero__concept-label">{{ conceptLabel }}</p>
        <p v-if="!loading" class="verse-hero__concept-title">{{ conceptTitle }}</p>
        <span
          v-else
          class="verse-hero__skeleton verse-hero__skeleton--concept"
          aria-hidden="true"
        />
      </div>
    </aside>
  </section>
</template>

<script setup>
/** Props drive title line, sectioned text, aside concept, loading skeletons, save-disabled state. */
defineProps({
  /** e.g. "6.3 — Bhagavad Gita — Chapter 6, Verse 3" */
  verseTitleLine: {
    type: String,
    required: true,
  },
  sanskritLines: {
    type: Array,
    required: true,
  },
  translation: {
    type: String,
    required: true,
  },
  illustrationSrc: {
    type: String,
    required: true,
  },
  illustrationAlt: {
    type: String,
    default: '',
  },
  conceptLabel: {
    type: String,
    required: true,
  },
  conceptTitle: {
    type: String,
    required: true,
  },
  bookmarked: {
    type: Boolean,
    default: false,
  },
  favorited: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  contentBusy: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle-bookmark', 'toggle-favorite'])
</script>

<style scoped lang="scss">
.verse-hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  align-items: start;
  margin-bottom: 16px;
}

@media (min-width: 1024px) {
  .verse-hero {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    gap: 20px 24px;
    align-items: start;
  }
}

.verse-hero__main {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding-top: 10px;
  padding-right: clamp(12px, 2.5vw, 24px);
}

.verse-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 4px;
}

.verse-hero__icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid rgba(15, 58, 138, 0.12);
  background: #fff;
  color: var(--color-primary, #0f3a8a);
  cursor: pointer;
  transition:
    background 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease,
    transform 0.15s ease;
}

.verse-hero__icon-btn:hover:not(:disabled) {
  background: var(--color-primary, #0f3a8a);
  color: #fff;
  border-color: var(--color-primary, #0f3a8a);
}

.verse-hero__icon-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.verse-hero__icon-btn--on {
  background: var(--color-primary, #0f3a8a);
  color: #fff;
  border-color: var(--color-primary, #0f3a8a);
}

.verse-hero__icon-btn--on:hover:not(:disabled) {
  filter: brightness(1.05);
}

.verse-hero__svg {
  width: 22px;
  height: 22px;
  display: block;
}

.verse-hero__title-line {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.2rem, 2.6vw, 1.55rem);
  font-weight: 600;
  font-style: normal;
  color: #1a2d4d;
  line-height: 1.35;
  letter-spacing: 0.015em;
  margin-top: 8px;
}

.verse-hero__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}

.verse-hero__section-title {
  margin: 0;
  font-family: var(--font-sans);
  font-size: clamp(0.9375rem, 1.65vw, 1.125rem);
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: #3d4a5c;
}

.verse-hero__sanskrit {
  margin: 0 0 12px;
  font-family: var(--font-serif);
  font-size: clamp(0.9rem, 1.5vw, 1.05rem);
  font-style: italic;
  line-height: 1.45;
  color: var(--verse-text, #2d2d2d);
}

.verse-hero__sanskrit p {
  margin: 0 0 0.15em;
}

.verse-hero__translation {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(0.85rem, 1.4vw, 1rem);
  line-height: 1.65;
  color: var(--verse-text, #2d2d2d);
}

/* Skeleton placeholders while fetching */
@keyframes verse-shimmer {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}

.verse-hero__skeleton {
  display: block;
  border-radius: 8px;
  background: linear-gradient(90deg, #ece8e0 0%, #f5f1ea 45%, #ece8e0 90%);
  background-size: 200% 100%;
  animation: verse-shimmer 1.2s ease-in-out infinite;
}

.verse-hero__skeleton--title {
  height: 1.35em;
  width: min(100%, 420px);
}

.verse-hero__skeleton-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.verse-hero__skeleton--line {
  height: 1.15em;
}

.verse-hero__skeleton--lg {
  width: 100%;
}
.verse-hero__skeleton--md {
  width: 92%;
}
.verse-hero__skeleton--sm {
  width: 68%;
}
.verse-hero__skeleton--full {
  width: 100%;
}
.verse-hero__skeleton--wide {
  width: 95%;
}
.verse-hero__skeleton--mid {
  width: 72%;
}

.verse-hero__skeleton--concept {
  height: 1.25rem;
  width: 75%;
  margin-top: 4px;
}

.verse-hero__aside {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  min-width: 0;
}

@media (min-width: 1024px) {
  .verse-hero__aside {
    align-items: flex-end;
  }
}

.verse-hero__figure {
  position: relative;
  width: 100%;
  max-width: 280px;
  max-height: 340px;
  margin-inline: auto;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(10, 25, 49, 0.14);
  aspect-ratio: 4 / 5;
  background: #e8e4dc;
}

@media (min-width: 1024px) {
  .verse-hero__figure {
    margin-inline: 0 0;
    margin-left: auto;
    margin-right: 24px;
  }
}

.verse-hero__img-placeholder {
  width: 100%;
  height: 100%;
  min-height: 200px;
  background: linear-gradient(90deg, #ddd8cf 0%, #ebe6de 50%, #ddd8cf 100%);
  background-size: 200% 100%;
  animation: verse-shimmer 1.2s ease-in-out infinite;
}

.verse-hero__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.verse-hero__concept {
  width: 100%;
  max-width: 280px;
  margin-top: 8px;
  text-align: left;
}

@media (min-width: 1024px) {
  .verse-hero__concept {
    margin-left: auto;
    margin-right: 24px;
  }
}

.verse-hero__concept-label {
  margin: 0 0 6px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--verse-muted, #6b6b6b);
}

.verse-hero__concept-title {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.15rem, 2vw, 1.35rem);
  color: var(--verse-text, #2d2d2d);
}
</style>
