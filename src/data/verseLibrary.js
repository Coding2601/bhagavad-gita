/**
 * Offline-first verse text and metadata; merged with API payload on verse pages when available.
 */
import { VERSE_DEFAULT_ILLUSTRATION } from '@/utils/constants.js'
import { getChapterDisplayName } from '@/utils/verseCatalog.js'
import { getChapterImageUrl } from '@/utils/chapterImages.js'

/**
 * Curated verse copy keyed as `${chapter}-${verseNumber}`.
 * Missing keys fall back to {@link buildFallbackVerseContent}.
 */
const ENTRIES = {
  '2-47': {
    sanskritLines: [
      'karmaṇy-evādhikāras te mā phaleṣhu',
      'kadācana |',
      'mā karma-phala-hetur bhūr mā te',
      'saṅgo ’stv akarmaṇi ||',
    ],
    translation:
      'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.',
    conceptLabel: 'CURRENT CONCEPT',
    conceptTitle: 'Nishkama Karma (Selfless Action)',
    illustrationAlt: 'Chapter illustration',
    exegesis: [
      'The verse teaches the fundamental principle of Nishkama Karma—performing actions without attachment to outcomes. Shri Krishna advises Arjuna that while he has authority over the effort, the results are governed by universal laws and diverse external factors.',
      'Living in the “fruit” of action causes anxiety and suffering, whereas focusing on the “process” leads to mastery and tranquility. By detaching from personal gain, the seeker remains equanimous in both success and failure.',
    ],
  },
}

function buildFallbackVerseContent(chapter, verse) {
  const chName = getChapterDisplayName(chapter) || `Chapter ${chapter}`
  const illustrationSrc = getChapterImageUrl(chapter) || VERSE_DEFAULT_ILLUSTRATION
  return {
    sanskritLines: [
      'śrīmad bhagavad gītā',
      `${chName}`,
      `— verse ${verse} —`
    ],
    translation: 'Translation for this verse will appear here when connected to your content source. Until then, use this area to preview layout and navigation.',
    conceptLabel: 'CURRENT CONCEPT',
    conceptTitle: `${chName}`,
    illustrationSrc,
    illustrationAlt: `Chapter ${chapter} illustration`,
    exegesis: [
      `This verse belongs to ${chName}. Commentary or reflection can be added here.`,
      'Use the verse grid to navigate within this chapter; the active verse is highlighted.',
    ],
  }
}

export function getVerseContent(chapter, verse) {
  const c = Number(chapter)
  const v = Number(verse)
  const key = `${c}-${v}`
  const entry = ENTRIES[key]
  const fallback = buildFallbackVerseContent(c, v)
  const chapterImage = getChapterImageUrl(c) || VERSE_DEFAULT_ILLUSTRATION
  if (!entry) return fallback
  return {
    ...fallback,
    ...entry,
    sanskritLines: entry.sanskritLines?.length ? entry.sanskritLines : fallback.sanskritLines,
    exegesis: Array.isArray(entry.exegesis) && entry.exegesis.length ? entry.exegesis : fallback.exegesis,
    illustrationSrc: entry.illustrationSrc ?? chapterImage,
    illustrationAlt: entry.illustrationAlt ?? fallback.illustrationAlt,
  }
}
