/**
 * Authenticated axios helpers: POST/GET with Bearer token from Firebase.
 * Handles 500/502 errors with "server is down" message.
 */
import axios from 'axios'
import { getFirebaseToken } from '@/utils/firebaseAuth.js'
import { API } from '@/utils/constants.js'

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

export async function postWithAuth(path, payload) {
  try {
    const token = await getFirebaseToken(true)
    const { data } = await axios.post(
      `${API.BASE_URL}${path}`,
      payload,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      },
      {
        crossdomain: true
      }
    )
    return data
  } catch (error) {
    return handleServerError(error)
  }
}

export async function getWithAuth(path, params = {}) {
  try {
    const token = await getFirebaseToken(true)
    const { data } = await axios.get(
      `${API.BASE_URL}${path}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      }
    )
    return data
  } catch (error) {
    return handleServerError(error)
  }
}