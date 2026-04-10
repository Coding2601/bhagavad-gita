/**
 * Login form validation (email + password) built on shared email rules.
 */
import { validateEmail } from '@/composables/useSignupValidation.js'

export function validateLoginPassword(value) {
  const v = typeof value === 'string' ? value : ''
  if (!v) return 'Password is required'
  return ''
}

/**
 * @param {{ email: string, password: string }} fields
 * @returns {Record<string, string>}
 */
export function getLoginErrors(fields) {
  return {
    email: validateEmail(fields.email),
    password: validateLoginPassword(fields.password),
  }
}

export function isLoginFormValid(fields) {
  return !Object.values(getLoginErrors(fields)).some(Boolean)
}
