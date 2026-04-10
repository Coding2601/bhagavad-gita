<!-- Route /saved — bookmarks vs favorites tabs, API refresh per tab. -->
<template>
  <div class="saved-shell">
    <Sidebar
      :primary-items="primaryNavItems"
      :learning-items="learningNavItems"
      :active-item="activeMenu"
      :collapsed="isSidebarCollapsed"
      @toggle-collapse="isSidebarCollapsed = !isSidebarCollapsed"
    />

    <main class="saved-main">
      <TopHeader />
      <section class="saved-scroll">
        <div class="saved-content">
          <header class="saved-content__header">
            <h1>Saved Wisdom</h1>
            <p>Your personal collection of verses</p>
          </header>

          <div class="saved-content__toggle">
            <SavedToggle v-model="mode" :options="modes" />
          </div>

          <p v-if="listLoading" class="saved-content__status">Loading…</p>
          <SavedVerseGrid v-else :mode="mode" :items="visibleItems" @toggle="handleToggle" />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
/**
 * Fetches bookmarks or favorites from API when tab changes; grid shows current list only.
 */
import { computed, ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '@/components/sidebar/Sidebar.vue'
import TopHeader from '@/components/header/TopHeader.vue'
import SavedToggle from '@/components/saved/SavedToggle.vue'
import SavedVerseGrid from '@/components/saved/SavedVerseGrid.vue'
import { NAV_ITEMS } from '@/utils/constants.js'
import { useBookmarks } from '@/composables/useBookmarks.js'

const route = useRoute()
const isSidebarCollapsed = ref(true)
const mode = ref('bookmarks')
const listLoading = ref(false)

const { bookmarks, favorites, getBookmarks, getFavorites } = useBookmarks()

onMounted(async () => {
  listLoading.value = true
  try {
    await getBookmarks()
  } finally {
    listLoading.value = false
  }
})

watch(mode, async (m) => {
  listLoading.value = true
  try {
    if (m === 'bookmarks') {
      await getBookmarks()
    } else {
      await getFavorites()
    }
  } finally {
    listLoading.value = false
  }
})

function handleToggle() {
  /* lists update reactively via composable + API */
}

const modes = [
  { id: 'bookmarks', label: 'Bookmarks' },
  { id: 'favorites', label: 'Favorites' },
]

const activeMenu = computed(() => route.name || 'saved')

const primaryNavItems = NAV_ITEMS.PRIMARY

const learningNavItems = NAV_ITEMS.LEARNING

/** Lists are kept separate: bookmarks tab shows only `bookmarks`, favorites tab only `favorites`. */
const visibleItems = computed(() =>
  mode.value === 'bookmarks' ? bookmarks.value : favorites.value,
)
</script>

<style scoped lang="scss">
.saved-shell {
  display: flex;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  background: #f8f5f0;
}

.saved-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.saved-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.saved-content {
  max-width: 1050px;
  margin: 0 auto;
  width: 100%;
  padding: 38px var(--space-5) var(--space-8);
}

.saved-content__header {
  text-align: center;
}

.saved-content__header h1 {
  margin: 0 0 6px;
  font-size: clamp(2rem, 4vw, 2.7rem);
  font-family: var(--font-serif);
  color: #111827;
}

.saved-content__header p {
  margin: 0;
  color: #8a909b;
  font-size: 0.9rem;
}

.saved-content__toggle {
  margin: 28px 0 30px;
  display: flex;
  justify-content: center;
}

.saved-content__status {
  text-align: center;
  margin: 0;
  color: #6b7280;
  font-size: 0.95rem;
}
</style>
