/**
 * Vue Router beforeEach guard: public auth routes vs protected app routes using Firebase session.
 */
import { checkTokenValidity } from '@/utils/firebaseAuth.js'
import { AUTH_PUBLIC_ROUTE_NAMES, ROUTES } from '@/utils/constants.js'

/**
 * Router guard: public routes allow guests; app routes require verified + valid token.
 */
export async function authNavigationGuard(to) {
  const isPublic = AUTH_PUBLIC_ROUTE_NAMES.includes(to.name)

  const { valid } = await checkTokenValidity()

  if (isPublic) {
    if (valid) {
      const raw = to.query.redirect
      if (to.name === ROUTES.LOGIN && typeof raw === 'string' && raw.startsWith('/')) {
        return raw
      }
      return { path: '/home' }
    }
    return true
  }

  if (!valid) {
    return {
      name: ROUTES.LOGIN,
      query: to.fullPath && to.fullPath !== '/' ? { redirect: to.fullPath } : undefined,
    }
  }

  return true
}
