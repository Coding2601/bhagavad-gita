/**
 * Resolve public URL for chapter hero/illustration assets under `public/chapter_images/`.
 */
import { CHAPTER_IMAGES } from '@/utils/constants.js'

/**
 * Public URL for a chapter illustration in `public/chapter_images/`.
 * Example: chapter 3 → `/chapter_images/3.png` (see CHAPTER_IMAGES naming).
 */
export function getChapterImageUrl(chapter) {
  const n = Number(chapter)
  if (!Number.isInteger(n) || n < 1) return CHAPTER_IMAGES.FALLBACK
  const name = CHAPTER_IMAGES.FILE_PATTERN.replace('{n}', String(n))
  return `${CHAPTER_IMAGES.BASE_PATH}/image ${name}`
}
