/**
 * Normalize API sloka strings into trimmed non-empty lines for display.
 */
export function splitSlokaLines(text) {
  if (text == null || text === '') return []
  const s = String(text)
  return s
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
}
