/**
 * Verse counts per chapter (1–18), Bhagavad Gita — plus validation and English chapter (yoga) names.
 */
export const CHAPTER_VERSE_COUNTS = [
  47, 72, 43, 42, 29, 47, 30, 28, 34, 42, 55, 20, 35, 27, 20, 24, 28, 78,
]

export const CHAPTER_COUNT = CHAPTER_VERSE_COUNTS.length

export function getVerseCountForChapter(chapter) {
  const c = Number(chapter)
  if (!Number.isInteger(c) || c < 1 || c > CHAPTER_COUNT) return 0
  return CHAPTER_VERSE_COUNTS[c - 1]
}

export function isValidVerseRef(chapter, verse) {
  const c = Number(chapter)
  const v = Number(verse)
  const max = getVerseCountForChapter(c)
  return Number.isInteger(c) && Number.isInteger(v) && c >= 1 && c <= CHAPTER_COUNT && v >= 1 && v <= max
}

/** Sanskrit chapter titles (Yoga names) for labels — same order as chapters 1–18 */
export const CHAPTER_NAMES_EN = [
  'Arjuna Vishada Yoga',
  'Sankhya Yoga',
  'Karma Yoga',
  'Jnana Karma Sanyasa Yoga',
  'Karma Sanyasa Yoga',
  'Dhyana Yoga',
  'Jnana Vijnana Yoga',
  'Akshara Brahma Yoga',
  'Raja Vidya Raja Guhya Yoga',
  'Vibhuti Yoga',
  'Vishvarupa Darshana Yoga',
  'Bhakti Yoga',
  'Kshetra Kshetrajna Vibhaga Yoga',
  'Gunatraya Vibhaga Yoga',
  'Purushottama Yoga',
  'Daivasura Sampad Vibhaga Yoga',
  'Shraddhatraya Vibhaga Yoga',
  'Moksha Sanyasa Yoga',
]

export function getChapterDisplayName(chapter) {
  const c = Number(chapter)
  if (!Number.isInteger(c) || c < 1 || c > CHAPTER_COUNT) return ''
  return CHAPTER_NAMES_EN[c - 1]
}
