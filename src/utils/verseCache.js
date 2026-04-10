/**
 * Optional localStorage LRU cache for recently fetched verses (key may be extended in constants).
 */
import { STORAGE_KEYS } from '@/utils/constants.js'

const MAX_CACHED_VERSES = 10
const CACHE_KEY = STORAGE_KEYS.CACHED_VERSES || 'gita_cached_verses'

/**
 * Get cached verses from localStorage
 * @returns {Array} Array of cached verse objects
 */
export function getCachedVerses() {
  try {
    const cached = localStorage.getItem(CACHE_KEY)
    return cached ? JSON.parse(cached) : []
  } catch {
    return []
  }
}

/**
 * Save verses to localStorage cache (maintains max 10 verses, LRU eviction)
 * @param {Object} verseData - Verse data to cache
 * @param {number} verseData.chpt_no - Chapter number
 * @param {number} verseData.verse_no - Verse number
 * @param {string} verseData.eng_sloka - English translation
 * @param {string} verseData.sans_sloka - Sanskrit text
 * @param {string} verseData.chapterName - Chapter name
 */
export function cacheVerse(verseData) {
  try {
    const cached = getCachedVerses()
    const key = `${verseData.chpt_no}-${verseData.verse_no}`
    
    // Remove if already exists (to move to front)
    const filtered = cached.filter(v => `${v.chpt_no}-${v.verse_no}` !== key)
    
    // Add new verse at beginning with timestamp
    const newEntry = {
      ...verseData,
      chpt_no: Number(verseData.chpt_no),
      verse_no: Number(verseData.verse_no),
      cachedAt: new Date().toISOString()
    }
    
    const updated = [newEntry, ...filtered].slice(0, MAX_CACHED_VERSES)
    localStorage.setItem(CACHE_KEY, JSON.stringify(updated))
  } catch (e) {
    console.warn('Failed to cache verse:', e)
  }
}

/**
 * Get a specific verse from cache
 * @param {number} chpt_no - Chapter number
 * @param {number} verse_no - Verse number
 * @returns {Object|null} Cached verse data or null
 */
export function getCachedVerse(chpt_no, verse_no) {
  const cached = getCachedVerses()
  const key = `${chpt_no}-${verse_no}`
  return cached.find(v => `${v.chpt_no}-${v.verse_no}` === key) || null
}

/**
 * Clear all cached verses
 */
export function clearCachedVerses() {
  try {
    localStorage.removeItem(CACHE_KEY)
  } catch (e) {
    console.warn('Failed to clear verse cache:', e)
  }
}
