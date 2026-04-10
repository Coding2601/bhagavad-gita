<!-- Grid hero card linking to last-viewed chapter/verse from localStorage. -->
<template>
  <article class="reflection-card">
    <img class="reflection-card__bg" :src="imageSrc" alt="" />
    <div class="reflection-card__overlay" />
    <div class="reflection-card__content">
      <span class="reflection-card__badge">Daily Reflection</span>
      <h2 class="reflection-card__title">{{ chapter }}</h2>
      <p class="reflection-card__quote">"{{ quote }}"</p>
      <RouterLink
        class="reflection-card__button"
        :to="{ name: 'verse', params: { chapter: String(chapterNumber), verse: String(resumeVerse) } }"
      >
        Continue Reading
      </RouterLink>
    </div>
  </article>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  chapter: {
    type: String,
    required: true,
  },
  quote: {
    type: String,
    required: true,
  },
  imageSrc: {
    type: String,
    required: true,
  },
  /** Chapter index (1–18) for navigation to `/verse/:chapter/:verse` */
  chapterNumber: {
    type: Number,
    default: 18,
  },
  /** Verse to open for “Continue reading” (last viewed verse when restored from storage). */
  resumeVerse: {
    type: Number,
    default: 1,
  },
})
</script>

<style scoped lang="scss">
.reflection-card {
  position: relative;
  margin-bottom: var(--space-8);
  padding: clamp(24px, 3vw, 40px);
  border-radius: 16px;
  overflow: hidden;
  background: #002046;
  color: #fff;
  box-shadow: 0 16px 32px rgba(0, 32, 70, 0.18);
}

.reflection-card__bg,
.reflection-card__overlay {
  position: absolute;
  inset: 0;
}

.reflection-card__bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.18;
}

.reflection-card__overlay {
  background: linear-gradient(90deg, rgba(0, 32, 70, 0.9) 0%, rgba(0, 32, 70, 0.6) 60%, rgba(0, 32, 70, 0.4) 100%);
}

.reflection-card__content {
  position: relative;
  z-index: 1;
  max-width: 40rem;
}

.reflection-card__badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.reflection-card__title {
  margin: 14px 0 0;
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 2.8vw, 2.1rem);
}

.reflection-card__quote {
  margin: var(--space-3) 0 0;
  color: #e6ebf2;
  font-style: italic;
}

.reflection-card__button {
  margin-top: var(--space-5);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: #fff;
  color: #002046;
  font-weight: 600;
  font-size: 0.92rem;
  padding: 10px 18px;
  text-decoration: none;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.reflection-card__button:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}
</style>
