/**
 * Fetch verse JSON from API (Bearer) with optional verseCache integration.
 * Handles 500/502 errors with "server is down" message.
 */
import axios from 'axios'
import { getFirebaseToken } from '@/utils/firebaseAuth.js'
import { API } from '@/utils/constants.js'
import { getCachedVerse, cacheVerse } from '@/utils/verseCache.js'

/**
 * Checks if error status indicates server is down
 * @param {number} status - HTTP status code
 * @returns {boolean}
 */
function isServerDown(status) {
  return status === 500 || status === 502 || status === 503 || status === 504
}

/**
 * Returns user-friendly error message for server errors
 * @param {Error} error - Axios error object
 * @returns {Error} - Error with user-friendly message
 */
function handleServerError(error) {
  if (error.response && isServerDown(error.response.status)) {
    const serverError = new Error('Server is down. Please try again later.')
    serverError.status = error.response.status
    serverError.isServerDown = true
    throw serverError
  }
  throw error
}

/**
 * Fetches verse payload from backend (with localStorage caching).
 * @returns {Promise<{
 *   eng_sloka?: string,
 *   sans_sloka?: string,
 *   verse?: string | number,
 *   num_verses?: number,
 *   chapterName?: string
 * }>}
 */
export async function fetchVerseFromApi(chapter, verse) {
  try {
    const c = Number(chapter)
    const v = Number(verse)

    // Check cache first
    const cached = getCachedVerse(c, v)
    if (cached) {
      console.log(`[verse cache] Hit for ${c}-${v}`)
      return cached
    }

    const url = `${API.BASE_URL}${API.getVersePath(c, v)}`
    const token = await getFirebaseToken(true)
    const { data } = await axios.get(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }, {
      crossdomain: true
    })

    // Cache the result
    if (data) {
      cacheVerse({
        chpt_no: c,
        verse_no: v,
        ...data
      })
    }

    return data
  } catch (error) {
    return handleServerError(error)
  }
}

/**
 * Fetches a random verse from backend.
 * @returns {Promise<{
 *   chapter?: number,
 *   verse?: number,
 *   eng_sloka?: string,
 *   sans_sloka?: string,
 *   verse_title?: string,
 *   chapterName?: string
 * }>}
 */
export async function fetchRandomVerseFromApi() {
  try {
    const url = `${API.BASE_URL}/getRandomVerse`
    const token = await getFirebaseToken(true)
    const { data } = await axios.get(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }, {
      crossdomain: true
    })
    return data
  } catch (error) {
    return handleServerError(error)
  }
}
