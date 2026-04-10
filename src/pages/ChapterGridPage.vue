<!-- Route /grid — chapter index, optional daily reflection from last-viewed chapter. -->
<template>
  <div class="grid-shell">
    <Sidebar
      :primary-items="primaryNavItems"
      :learning-items="learningNavItems"
      :active-item="activeMenu"
      :collapsed="isSidebarCollapsed"
      @toggle-collapse="isSidebarCollapsed = !isSidebarCollapsed"
    />

    <main class="grid-main">
      <TopHeader />
      <section class="grid-scroll">
        <div class="grid-content">
          <nav class="chapter-breadcrumb" aria-label="Breadcrumb">
            <ol class="chapter-breadcrumb__list">
              <li class="chapter-breadcrumb__item">
                <RouterLink class="chapter-breadcrumb__link" :to="{ name: 'home' }">Home</RouterLink>
              </li>
              <li class="chapter-breadcrumb__sep" aria-hidden="true">
                <svg class="chapter-breadcrumb__chevron" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </li>
              <li class="chapter-breadcrumb__item chapter-breadcrumb__item--current">
                <span aria-current="page">All Chapters</span>
              </li>
            </ol>
          </nav>
          <GridIntro
            title="Explore the Chapters of the Gita"
            subtitle="Journey through 18 chapters and 700 verses of timeless wisdom."
          />
          <DailyReflectionCard
            v-if="lastViewed"
            :chapter-number="lastViewed.chapterNumber"
            :chapter="lastViewed.chapter"
            :quote="lastViewed.quote"
            :image-src="lastViewed.imageSrc"
            :resume-verse="lastViewed.verseNumber"
          />
          <ChapterGridSection :chapters="chapters" />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
/**
 * Static chapter metadata list; lastViewed from localStorage for DailyReflectionCard.
 */
import { computed, onMounted, ref } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import Sidebar from '@/components/sidebar/Sidebar.vue'
import TopHeader from '@/components/header/TopHeader.vue'
import GridIntro from '@/components/grid/GridIntro.vue'
import DailyReflectionCard from '@/components/grid/DailyReflectionCard.vue'
import ChapterGridSection from '@/components/grid/ChapterGridSection.vue'
import { NAV_ITEMS } from '@/utils/constants.js'
import { readLastViewedChapter } from '@/utils/lastViewedChapter.js'

const route = useRoute()
const isSidebarCollapsed = ref(true)
const lastViewed = ref(null)

onMounted(() => {
  lastViewed.value = readLastViewedChapter()
})
const activeMenu = computed(() => route.name || 'grid')

const primaryNavItems = NAV_ITEMS.PRIMARY

const learningNavItems = NAV_ITEMS.LEARNING

const chapters = [
  { number: 1, sanskrit: 'Arjuna Vishada Yoga', title: 'The Distress of Arjuna', summary: 'Arjuna faces a moral crisis before battle.', verses: 47, theme: 'Karma Yoga' },
  { number: 2, sanskrit: 'Sankhya Yoga', title: 'The Book of Doctrines', summary: 'Krishna explains the eternal soul and right action.', verses: 72, theme: 'Jnana Yoga' },
  { number: 3, sanskrit: 'Karma Yoga', title: 'The Yoga of Action', summary: 'Selfless action is the path to inner purification.', verses: 43, theme: 'Karma Yoga' },
  { number: 4, sanskrit: 'Jnana Karma Sanyasa Yoga', title: 'Wisdom in Action', summary: 'Knowledge transforms action into liberation.', verses: 42, theme: 'Jnana Yoga' },
  { number: 5, sanskrit: 'Karma Sanyasa Yoga', title: 'Renunciation and Action', summary: 'True renunciation is acting without attachment.', verses: 29, theme: 'Sanyasa' },
  { number: 6, sanskrit: 'Dhyana Yoga', title: 'The Yoga of Meditation', summary: 'Discipline and meditation lead to steadiness.', verses: 47, theme: 'Dhyana Yoga' },
  { number: 7, sanskrit: 'Jnana Vijnana Yoga', title: 'Knowledge and Realization', summary: 'Krishna reveals his divine nature to Arjuna.', verses: 30, theme: 'Bhakti Yoga' },
  { number: 8, sanskrit: 'Akshara Brahma Yoga', title: 'The Imperishable Absolute', summary: 'The final remembrance determines one’s destination.', verses: 28, theme: 'Brahma Vidya' },
  { number: 9, sanskrit: 'Raja Vidya Raja Guhya Yoga', title: 'The Royal Secret', summary: 'Devotion opens the highest and most secret knowledge.', verses: 34, theme: 'Bhakti Yoga' },
  { number: 10, sanskrit: 'Vibhuti Yoga', title: 'Divine Glories', summary: 'Krishna describes his manifestations in creation.', verses: 42, theme: 'Vibhuti' },
  { number: 11, sanskrit: 'Vishvarupa Darshana Yoga', title: 'The Cosmic Vision', summary: 'Arjuna beholds Krishna’s universal form.', verses: 55, theme: 'Darshana' },
  { number: 12, sanskrit: 'Bhakti Yoga', title: 'The Yoga of Devotion', summary: 'Loving devotion is praised as a direct path.', verses: 20, theme: 'Bhakti Yoga' },
  { number: 13, sanskrit: 'Kshetra Kshetrajna Vibhaga Yoga', title: 'Field and Knower', summary: 'Distinction between body, mind, and the self.', verses: 35, theme: 'Jnana Yoga' },
  { number: 14, sanskrit: 'Gunatraya Vibhaga Yoga', title: 'Three Modes of Nature', summary: 'Sattva, rajas, and tamas shape human behavior.', verses: 27, theme: 'Gunas' },
  { number: 15, sanskrit: 'Purushottama Yoga', title: 'The Supreme Person', summary: 'Krishna reveals the highest reality beyond change.', verses: 20, theme: 'Vedanta' },
  { number: 16, sanskrit: 'Daivasura Sampad Vibhaga Yoga', title: 'Divine and Demonic Qualities', summary: 'A guide to virtues that uplift and traits that bind.', verses: 24, theme: 'Ethics' },
  { number: 17, sanskrit: 'Shraddhatraya Vibhaga Yoga', title: 'Threefold Faith', summary: 'Faith and worship reflect one’s inner nature.', verses: 28, theme: 'Shraddha' },
  { number: 18, sanskrit: 'Moksha Sanyasa Yoga', title: 'Liberation through Renunciation', summary: 'The Gita concludes with surrender and freedom.', verses: 78, theme: 'Moksha' },
]
</script>

<style scoped lang="scss">
.grid-shell {
  display: flex;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  background: #fdf9f3;
}

.grid-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.grid-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.grid-content {
  max-width: 1180px;
  margin: 0 auto;
  padding: clamp(12px, 2vw, 24px) var(--space-6) var(--space-8);
}

@media (max-width: 960px) {
  .grid-content {
    padding-inline: var(--space-4);
  }
}

.chapter-breadcrumb {
  margin: 0 0 8px;
  padding: 0;
}

.chapter-breadcrumb__list {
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

.chapter-breadcrumb__link {
  color: var(--color-primary, #0f3a8a);
  font-weight: 500;
  text-decoration: none;
  border-radius: 4px;
}

.chapter-breadcrumb__link:hover {
  text-decoration: underline;
}

.chapter-breadcrumb__sep {
  display: flex;
  align-items: center;
  color: #94a3b8;
  user-select: none;
}

.chapter-breadcrumb__chevron {
  width: 1rem;
  height: 1rem;
  display: block;
  flex-shrink: 0;
  opacity: 0.85;
}

.chapter-breadcrumb__item--current span {
  color: var(--verse-text, #2d2d2d);
  font-weight: 600;
}
</style>
