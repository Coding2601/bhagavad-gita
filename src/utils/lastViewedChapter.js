/**
 * Persist / read last opened chapter+verse for grid “Daily reflection” card (localStorage).
 */
import { CHAPTER_IMAGES, STORAGE_KEYS } from '@/utils/constants.js'
import { getChapterDisplayName } from '@/utils/verseCatalog.js'

function truncateQuote(text, max) {
  if (typeof text !== 'string') return ''
  const t = text.trim()
  if (t.length <= max) return t
  return `${t.slice(0, max - 1)}…`
}

/**
 * Persist the chapter/verse the user last opened (verse or random page).
 * @see readLastViewedChapter
 */
export function recordLastViewedChapterView({ chapterNumber, verseNumber, chapterName, quote }) {
  const n = Number(chapterNumber)
  if (!Number.isInteger(n) || n < 1 || n > 18) return

  const titleEn =
    typeof chapterName === 'string' && chapterName.trim()
      ? chapterName.trim()
      : getChapterDisplayName(n)
  const chapterLabel = `Chapter ${n}: ${titleEn}`
  const imageSrc = `${CHAPTER_IMAGES.BASE_PATH}/${n}.jpg`

  try {
    localStorage.setItem(
      STORAGE_KEYS.LAST_VIEWED_CHAPTER,
      JSON.stringify({
        chapterNumber: n,
        verseNumber: Number(verseNumber) || 1,
        chapter: chapterLabel,
        quote: truncateQuote(quote, 280),
        imageSrc,
        updatedAt: new Date().toISOString(),
      }),
    )
  } catch {
    /* quota / private mode */
  }
}

/** @returns {null | { chapterNumber: number, verseNumber: number, chapter: string, quote: string, imageSrc: string }} */
export function readLastViewedChapter() {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LAST_VIEWED_CHAPTER)
    if (!raw) return null
    const o = JSON.parse(raw)
    if (!o || typeof o.chapterNumber !== 'number' || o.chapterNumber < 1 || o.chapterNumber > 18) {
      return null
    }
    return {
      chapterNumber: o.chapterNumber,
      verseNumber: typeof o.verseNumber === 'number' ? o.verseNumber : 1,
      chapter: typeof o.chapter === 'string' ? o.chapter : '',
      quote: typeof o.quote === 'string' ? o.quote : '',
      imageSrc: typeof o.imageSrc === 'string' ? o.imageSrc : `${CHAPTER_IMAGES.BASE_PATH}/${o.chapterNumber}.jpg`,
    }
  } catch {
    return null
  }
}
