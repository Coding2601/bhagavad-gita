<!-- Route /random — random verse from API with local fallback. -->
<template>
  <div class="verse-shell">
    <Sidebar
      :primary-items="primaryNavItems"
      :learning-items="learningNavItems"
      :active-item="activeMenu"
      :collapsed="isSidebarCollapsed"
      @toggle-collapse="isSidebarCollapsed = !isSidebarCollapsed"
    />

    <main class="verse-main">
      <TopHeader />
      <section ref="scrollRef" class="verse-scroll">
        <ContentLoadingOverlay :show="saveBusy" message="Saving your verse…" />
        <div class="verse-inner" :class="{ 'verse-inner--busy': saveBusy }">
          <VerseBreadcrumb v-if="hasChapterVerse" :chapter="chapterNum" :verse="verseNum" />
          <VerseHeroBlock
            :verse-title-line="verseTitleLine"
            :sanskrit-lines="mergedContent.sanskritLines"
            :translation="mergedContent.translation"
            :illustration-src="mergedContent.illustrationSrc"
            :illustration-alt="mergedContent.illustrationAlt"
            :concept-label="mergedContent.conceptLabel"
            :concept-title="mergedContent.conceptTitle"
            :bookmarked="isCurrentBookmarked"
            :favorited="isCurrentFavorited"
            :loading="verseLoading"
            :content-busy="saveBusy"
            @toggle-bookmark="onToggleBookmark"
            @toggle-favorite="onToggleFavorite"
          />
          <VerseDetailSection
            v-if="hasChapterVerse"
            :chapter="chapterNum"
            :current-verse="verseNum"
            :verse-count="verseCount"
            :total-chapters="CHAPTER_COUNT"
            :exegesis="mergedContent.exegesis"
            :loading="verseLoading"
          />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
/**
 * Random verse API with fallback random from verseCatalog; mirrors VersePage save UX.
 */
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '@/components/sidebar/Sidebar.vue'
import TopHeader from '@/components/header/TopHeader.vue'
import VerseHeroBlock from '@/components/verse/VerseHeroBlock.vue'
import VerseDetailSection from '@/components/verse/VerseDetailSection.vue'
import VerseBreadcrumb from '@/components/verse/VerseBreadcrumb.vue'
import { NAV_ITEMS, ROUTES, VERSE_DEFAULT_ILLUSTRATION } from '@/utils/constants.js'
import { getVerseContent } from '@/data/verseLibrary.js'
import { CHAPTER_COUNT, getVerseCountForChapter } from '@/utils/verseCatalog.js'
import { fetchRandomVerseFromApi } from '@/api/verseApi.js'
import { splitSlokaLines } from '@/utils/verseText.js'
import { useBookmarks } from '@/composables/useBookmarks.js'
import { recordLastViewedChapterView } from '@/utils/lastViewedChapter.js'
import ContentLoadingOverlay from '@/components/ui/ContentLoadingOverlay.vue'

const route = useRoute()
const scrollRef = ref(null)
const isSidebarCollapsed = ref(true)
const verseLoading = ref(false)
const saveBusy = ref(false)

const apiPayload = ref(null)

const { isBookmarked, isFavorite, toggleBookmark, toggleFavorite, getBookmarks, getFavorites } = useBookmarks()

const chapterNum = ref(null)
const verseNum = ref(null)

const hasChapterVerse = computed(
  () => chapterNum.value != null && verseNum.value != null,
)

const isCurrentBookmarked = computed(() =>
  hasChapterVerse.value ? isBookmarked(chapterNum.value, verseNum.value) : false,
)
const isCurrentFavorited = computed(() =>
  hasChapterVerse.value ? isFavorite(chapterNum.value, verseNum.value) : false,
)

const primaryNavItems = NAV_ITEMS.PRIMARY
const learningNavItems = NAV_ITEMS.LEARNING

const activeMenu = computed(() => {
  if (route.name === ROUTES.VERSE) return ROUTES.GRID
  return route.name || ROUTES.GRID
})

function generateRandomVerse() {
  const chapter = Math.floor(Math.random() * CHAPTER_COUNT) + 1
  const verseMax = getVerseCountForChapter(chapter)
  const verse = Math.floor(Math.random() * verseMax) + 1

  chapterNum.value = chapter
  verseNum.value = verse
}

const baseContent = computed(() => {
  if (!hasChapterVerse.value) {
    return {
      sanskritLines: [''],
      translation: '',
      illustrationSrc: VERSE_DEFAULT_ILLUSTRATION,
      illustrationAlt: '',
      conceptLabel: '',
      conceptTitle: '',
      exegesis: [''],
    }
  }
  return getVerseContent(chapterNum.value, verseNum.value)
})

const verseTitleLine = computed(() => {
  if (!hasChapterVerse.value) return '—'
  const c = chapterNum.value
  const v = verseNum.value
  return `${c}.${v} - Bhagavad Gita - Chapter ${c}, Verse ${v}`
})

onMounted(async () => {
  scrollMainToTop()
  await Promise.all([loadRandomVerse(), getBookmarks(), getFavorites()])
})

const mergedContent = computed(() => {
  const base = baseContent.value
  const d = apiPayload.value

  if (!d) return base

  const sansLines = splitSlokaLines(d.sans_sloka || d.verse_title)
  const verse = typeof d.verse === 'string' ? d.verse.trim() : String(d.verse || '')
  const eng = typeof d.eng_sloka === 'string' ? d.eng_sloka.trim() : ''

  return {
    ...base,
    sanskritLines: sansLines.length ? sansLines : base.sanskritLines,
    translation: eng || base.translation,
    exegesis: verse ? [verse] : base.exegesis,
    conceptLabel: d.chpt_no ? `Chapter ${d.chpt_no}` : base.conceptLabel,
    conceptTitle:
      (typeof d.chapterName === 'string' && d.chapterName.trim()) || base.conceptTitle,
  }
})

const displayVerseLabel = computed(() => {
  if (!hasChapterVerse.value) return ''
  return `${chapterNum.value}.${verseNum.value}`
})

const verseCount = computed(() => {
  const raw = apiPayload.value?.num_verses
  const n = typeof raw === 'string' ? Number(raw) : raw
  if (typeof n === 'number' && !Number.isNaN(n) && n > 0) return n
  if (!hasChapterVerse.value) return 0
  return getVerseCountForChapter(chapterNum.value)
})

function scrollMainToTop() {
  const el = scrollRef.value
  if (el) el.scrollTop = 0
}

async function loadRandomVerse() {
  verseLoading.value = true
  apiPayload.value = null
  try {
    const data = await fetchRandomVerseFromApi()
    console.log(data)
    apiPayload.value = data
    if (data?.chpt_no && data?.verse_no) {
      chapterNum.value = Number(data.chpt_no)
      verseNum.value = Number(data.verse_no)
    }
    const eng = typeof data?.eng_sloka === 'string' ? data.eng_sloka.trim() : ''
    const chapterName = typeof data?.chapterName === 'string' ? data.chapterName.trim() : ''
    if (chapterNum.value != null && verseNum.value != null) {
      recordLastViewedChapterView({
        chapterNumber: chapterNum.value,
        verseNumber: verseNum.value,
        chapterName: chapterName || undefined,
        quote: eng || baseContent.value?.translation,
      })
    }
  } catch (e) {
    console.warn('[random verse] API fetch failed, using local fallback', e?.message || e)
    generateRandomVerse()
    apiPayload.value = null
    const local = getVerseContent(chapterNum.value, verseNum.value)
    recordLastViewedChapterView({
      chapterNumber: chapterNum.value,
      verseNumber: verseNum.value,
      chapterName: undefined,
      quote: local?.translation,
    })
  } finally {
    verseLoading.value = false
  }
}

async function onToggleBookmark() {
  if (saveBusy.value || !hasChapterVerse.value) return
  saveBusy.value = true
  try {
    await toggleBookmark(chapterNum.value, verseNum.value, {
      verseLabel: displayVerseLabel.value,
      sanskrit: mergedContent.value.sanskritLines.join(' '),
      meaning: mergedContent.value.translation,
    })
  } catch {
    alert('We could not update your bookmark. Please check your connection and try again.')
  } finally {
    saveBusy.value = false
  }
}

async function onToggleFavorite() {
  if (saveBusy.value || !hasChapterVerse.value) return
  saveBusy.value = true
  try {
    await toggleFavorite(chapterNum.value, verseNum.value, {
      verseLabel: displayVerseLabel.value,
      sanskrit: mergedContent.value.sanskritLines.join(' '),
      meaning: mergedContent.value.translation,
    })
  } catch {
    alert('We could not update your favorites. Please check your connection and try again.')
  } finally {
    saveBusy.value = false
  }
}
</script>

<style scoped lang="scss">
.verse-shell {
  --verse-text: #2d2d2d;
  --verse-muted: #6b6b6b;
  --verse-card: #f6f3eb;
  --verse-nav-panel: #f0ece4;
  --verse-nav-active: #0a1931;

  display: flex;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  background: #fdf9f4;
}

.verse-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.verse-scroll {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.verse-inner {
  width: 100%;
  max-width: min(1320px, 100%);
  margin: 0 auto;
  padding: 6px 12px 16px;
  box-sizing: border-box;
  transition: filter 0.2s ease;
}

.verse-inner--busy {
  filter: blur(3px);
  pointer-events: none;
  user-select: none;
}

@media (min-width: 768px) {
  .verse-inner {
    padding: 8px 16px 20px;
  }
}
</style>
