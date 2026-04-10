/**
 * Bookmarks + favorites: reactive lists, localStorage sync, optimistic updates with API rollback.
 */
import { ref, watch } from 'vue'
import { STORAGE_KEYS } from '@/utils/constants.js'
import { addBookmarkApi, removeBookmarkApi, getBookmarksApi } from '@/api/bookmarkApi'
import { addFavoriteApi, removeFavoriteApi, getFavoritesApi } from '@/api/favoriteApi'

function loadJson(key, fallback) {
  if (typeof localStorage === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : fallback
  } catch {
    return fallback
  }
}

function persist(key, value) {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* quota / private mode */
  }
}

function sameVerse(a, chapter, verse) {
  return Number(a.chapter) === Number(chapter) && Number(a.verse) === Number(verse)
}

/** Normalize chapter + verse number from saved-item shape (verse may be "2.47" or 47). */
export function parseChapterVerseFromItem(item) {
  const ch = Number(item.chapter)
  let v = item.verse
  if (typeof v === 'string' && v.includes('.')) {
    const parts = v.split('.')
    v = Number(parts[parts.length - 1])
  } else {
    v = Number(v)
  }
  return { ch, v }
}

const bookmarks = ref(loadJson(STORAGE_KEYS.BOOKMARKS, []))
const favorites = ref(loadJson(STORAGE_KEYS.FAVORITES, []))

watch(
  bookmarks,
  (v) => persist(STORAGE_KEYS.BOOKMARKS, v),
  { deep: true },
)
watch(
  favorites,
  (v) => persist(STORAGE_KEYS.FAVORITES, v),
  { deep: true },
)

export function useBookmarks() {
  function isBookmarked(chapter, verse) {
    return bookmarks.value.some((b) => sameVerse(b, chapter, verse))
  }

  function isFavorite(chapter, verse) {
    return favorites.value.some((f) => sameVerse(f, chapter, verse))
  }

  async function getBookmarks() {
    try {
      const data = await getBookmarksApi()
      bookmarks.value = Array.isArray(data) ? data : []
    } catch (e) {
      console.warn('Failed to fetch bookmarks, using local data', e)
    }
    return bookmarks.value
  }

  async function getFavorites() {
    try {
      const data = await getFavoritesApi()
      favorites.value = Array.isArray(data) ? data : []
    } catch (e) {
      console.warn('Failed to fetch favorites, using local data', e)
    }
    return favorites.value
  }

  async function toggleBookmark(chapter, verse, meta = {}) {
    const ch = Number(chapter)
    const v = Number(verse)
    const idx = bookmarks.value.findIndex((b) => sameVerse(b, ch, v))
    if (idx > -1) {
      const removed = bookmarks.value[idx]
      bookmarks.value.splice(idx, 1)

      try {
        await removeBookmarkApi(ch, v)
      } catch (e) {
        bookmarks.value.splice(idx, 0, removed)
        throw e
      }
    } else {
      const newItem = {
        chapter: ch,
        verse: v,
        verseLabel: meta.verseLabel || `${ch}.${v}`,
        savedAt: new Date().toISOString(),
        ...meta,
      }

      bookmarks.value.push(newItem)

      try {
        await addBookmarkApi(newItem)
      } catch (e) {
        bookmarks.value.pop()
        throw e
      }
    }
    return isBookmarked(ch, v)
  }

  async function toggleFavorite(chapter, verse, meta = {}) {
    const ch = Number(chapter)
    const v = Number(verse)
    const idx = favorites.value.findIndex((f) => sameVerse(f, ch, v))
    if (idx > -1) {
      const removed = favorites.value[idx]
      favorites.value.splice(idx, 1)
      try {
        await removeFavoriteApi(ch, v)
      } catch (e) {
        favorites.value.splice(idx, 0, removed)
        throw e
      }
    } else {
      const newItem = {
        chapter: ch,
        verse: v,
        verseLabel: meta.verseLabel || `${ch}.${v}`,
        savedAt: new Date().toISOString(),
        ...meta,
      }

      favorites.value.push(newItem)

      try {
        await addFavoriteApi(newItem)
      } catch (e) {
        favorites.value.pop()
        throw e
      }

    }
    return isFavorite(ch, v)
  }

  function getItemStatus(item) {
    const { ch, v } = parseChapterVerseFromItem(item)
    return {
      isBookmarked: isBookmarked(ch, v),
      isFavorite: isFavorite(ch, v),
    }
  }

  /** Move from bookmarks → favorites (saved items UI). */
  async function toggleBookmarkToFavorite(item) {
    const { ch, v } = parseChapterVerseFromItem(item)
    const meta = {
      verseLabel: item.verseLabel || `${ch}.${v}`,
      sanskrit: item.sanskrit,
      meaning: item.meaning,
    }
    if (isBookmarked(ch, v)) {
      await toggleBookmark(ch, v)
      await toggleFavorite(ch, v, meta)
      return { isBookmarked: false, isFavorite: true }
    }
    return { isBookmarked: isBookmarked(ch, v), isFavorite: isFavorite(ch, v) }
  }

  return {
    bookmarks,
    favorites,
    getBookmarks,
    getFavorites,
    isBookmarked,
    isFavorite,
    toggleBookmark,
    toggleFavorite,
    getItemStatus,
    toggleBookmarkToFavorite,
    parseChapterVerseFromItem,
  }
}
