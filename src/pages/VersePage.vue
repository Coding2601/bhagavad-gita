<!-- Route /verse/:chapter/:verse — hero, breadcrumb, API merge, bookmarks/favorites. -->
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
          <VerseBreadcrumb :chapter="chapterNum" />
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
 * Loads verse from API by route params; merges with verseLibrary; bookmark/favorite with busy overlay.
 */
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Sidebar from '@/components/sidebar/Sidebar.vue'
import TopHeader from '@/components/header/TopHeader.vue'
import VerseHeroBlock from '@/components/verse/VerseHeroBlock.vue'
import VerseDetailSection from '@/components/verse/VerseDetailSection.vue'
import VerseBreadcrumb from '@/components/verse/VerseBreadcrumb.vue'
import { NAV_ITEMS, ROUTES } from '@/utils/constants.js'
import { getVerseContent } from '@/data/verseLibrary.js'
import { CHAPTER_COUNT, getVerseCountForChapter, isValidVerseRef } from '@/utils/verseCatalog.js'
import { fetchVerseFromApi } from '@/api/verseApi.js'
import { splitSlokaLines } from '@/utils/verseText.js'
import { useBookmarks } from '@/composables/useBookmarks.js'
import { recordLastViewedChapterView } from '@/utils/lastViewedChapter.js'
import ContentLoadingOverlay from '@/components/ui/ContentLoadingOverlay.vue'

const route = useRoute()
const router = useRouter()
const scrollRef = ref(null)
const isSidebarCollapsed = ref(true)
const verseLoading = ref(false)
const saveBusy = ref(false)

const apiPayload = ref(null)

const { isBookmarked, isFavorite, toggleBookmark, toggleFavorite, getBookmarks, getFavorites } =
  useBookmarks()

const isCurrentBookmarked = computed(() => isBookmarked(chapterNum.value, verseNum.value))
const isCurrentFavorited = computed(() => isFavorite(chapterNum.value, verseNum.value))

const primaryNavItems = NAV_ITEMS.PRIMARY
const learningNavItems = NAV_ITEMS.LEARNING

const activeMenu = computed(() => {
  if (route.name === ROUTES.VERSE) return ROUTES.GRID
  return route.name || ROUTES.GRID
})

const chapterNum = computed(() => Number(route.params.chapter))
const verseNum = computed(() => Number(route.params.verse))

const baseContent = computed(() => getVerseContent(chapterNum.value, verseNum.value))

const verseTitleLine = computed(() => {
  const c = chapterNum.value
  const v = verseNum.value
  return `${c}.${v} - Bhagavad Gita - Chapter ${c}, Verse ${v}`
})

onMounted(async () => {
  await Promise.all([getBookmarks(), getFavorites()])
})

watch(
  () => [route.params.chapter, route.params.verse],
  async () => {
    ensureValidRoute()
    scrollMainToTop()
    await loadVerseFromServer()
  },
  { immediate: true },
)

const mergedContent = computed(() => {
  const base = baseContent.value
  const d = apiPayload.value
  if (!d) return base

  const sansLines = splitSlokaLines(d.sans_sloka)
  const verse = typeof d.verse === 'string' ? d.verse.trim() : ''
  const eng = typeof d.eng_sloka === 'string' ? d.eng_sloka.trim() : ''

  return {
    ...base,
    conceptLabel: d.chpt_no ? `Chapter ${d.chpt_no}` : base.conceptLabel,
    sanskritLines: sansLines.length ? sansLines : base.sanskritLines,
    translation: eng || base.translation,
    exegesis: [verse],
    conceptTitle:
      (typeof d.chapterName === 'string' && d.chapterName.trim()) || base.conceptTitle,
  }
})

const verseCount = computed(() => {
  const raw = apiPayload.value?.num_verses
  const n = typeof raw === 'string' ? Number(raw) : raw
  if (typeof n === 'number' && !Number.isNaN(n) && n > 0) return n
  return getVerseCountForChapter(chapterNum.value)
})

const displayVerseLabel = computed(() => `${chapterNum.value}.${verseNum.value}`)

function ensureValidRoute() {
  if (isValidVerseRef(chapterNum.value, verseNum.value)) return
  router.replace({
    name: ROUTES.VERSE,
    params: { chapter: '2', verse: '47' },
  })
}

function scrollMainToTop() {
  const el = scrollRef.value
  if (el) el.scrollTop = 0
}

async function loadVerseFromServer() {
  if (!isValidVerseRef(chapterNum.value, verseNum.value)) return
  verseLoading.value = true
  apiPayload.value = null
  try {
    const data = await fetchVerseFromApi(chapterNum.value, verseNum.value)
    apiPayload.value = data
    const eng = typeof data?.eng_sloka === 'string' ? data.eng_sloka.trim() : ''
    const chapterName = typeof data?.chapterName === 'string' ? data.chapterName.trim() : ''
    recordLastViewedChapterView({
      chapterNumber: chapterNum.value,
      verseNumber: verseNum.value,
      chapterName: chapterName || undefined,
      quote: eng || baseContent.value?.translation,
    })
  } catch (e) {
    console.warn('[verse] API fetch failed, using local fallback', e?.message || e)
    recordLastViewedChapterView({
      chapterNumber: chapterNum.value,
      verseNumber: verseNum.value,
      chapterName: undefined,
      quote: baseContent.value?.translation,
    })
  } finally {
    verseLoading.value = false
  }
}

async function onToggleBookmark() {
  if (saveBusy.value) return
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
  if (saveBusy.value) return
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
