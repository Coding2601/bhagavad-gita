/**
 * Shared rules for sign up; reused by login, forgot-password, and other email/password flows.
 */
export const MIN_PASSWORD_LENGTH = 6

const EMAIL_RE =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/

export function validateFirstName(value) {
  const v = typeof value === 'string' ? value.trim() : ''
  if (!v) return 'First name is required'
  return ''
}

export function validateLastName(value) {
  const v = typeof value === 'string' ? value.trim() : ''
  if (!v) return 'Last name is required'
  return ''
}

export function validateEmail(value) {
  const v = typeof value === 'string' ? value.trim() : ''
  if (!v) return 'Email is required'
  if (!EMAIL_RE.test(v)) return 'Enter a valid email address'
  return ''
}

export function validatePassword(value) {
  const v = typeof value === 'string' ? value : ''
  if (!v) return 'Password is required'
  if (v.length < MIN_PASSWORD_LENGTH)
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters`
  return ''
}

export function validateConfirmPassword(password, confirm) {
  const c = typeof confirm === 'string' ? confirm : ''
  if (!c) return 'Confirm your password'
  if (c !== password) return 'Passwords do not match'
  return ''
}

/**
 * @param {{ firstName: string, lastName: string, email: string, password: string, confirmPassword: string }} fields
 * @returns {Record<string, string>}
 */
export function getSignupErrors(fields) {
  return {
    firstName: validateFirstName(fields.firstName),
    lastName: validateLastName(fields.lastName),
    email: validateEmail(fields.email),
    password: validatePassword(fields.password),
    confirmPassword: validateConfirmPassword(fields.password, fields.confirmPassword),
  }
}

export function isSignupFormValid(fields) {
  const e = getSignupErrors(fields)
  return !Object.values(e).some(Boolean)
}
