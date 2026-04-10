/**
 * POST to backend AI agent chat; includes optional display name for personalization.
 */
import { postWithAuth } from '@/utils/apiCatalog.js'
import { API } from '@/utils/constants.js'

/**
 * @param {{ prompt: string, userName?: string }} payload
 */
export async function chatWithAgent({ prompt, userName }) {
  const body = { prompt }
  const name = userName && String(userName).trim() ? String(userName).trim() : ''
  if (name) {
    body.prompt = `User ${name}: ${prompt}`
  }
  return postWithAuth(API.CHAT_WITH_AGENT, body)
}