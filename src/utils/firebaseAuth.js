/**
 * Firebase Auth singleton: app init, getIdToken, token validity check, signOut.
 */
import { getApps, initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, signOut } from 'firebase/auth'
import { firebaseConfig } from '@/config/firebase.config.js'

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

/** Singleton Firebase Auth instance */
export const auth = getAuth(app)

/**
 * Reads and returns the current Firebase Auth ID token.
 * Returns null if no user is signed in.
 * Pass forceRefresh = true to always get a fresh token from Firebase.
 */
export async function getFirebaseToken(forceRefresh = false) {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe()
      if (!user) {
        resolve(null)
        return
      }
      try {
        const token = await user.getIdToken(forceRefresh)
        resolve(token)
      } catch (error) {
        reject(error)
      }
    })
  })
}

/**
 * Checks whether the current user's token is valid.
 * Validity requires:
 *   1. A user is signed in
 *   2. The user's email is verified
 *   3. A fresh token can be successfully fetched (not expired / revoked)
 *
 * Returns an object: { valid: boolean, reason: string, token: string | null }
 */
export async function checkTokenValidity() {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe()

      if (!user) {
        resolve({
          valid: false,
          reason: 'No user is currently signed in.',
          token: null,
        })
        return
      }

      if (!user.emailVerified) {
        resolve({
          valid: false,
          reason: 'User email is not verified.',
          token: null,
        })
        return
      }

      try {
        const token = await user.getIdToken(true)
        resolve({
          valid: true,
          reason: 'Token is valid.',
          token,
        })
      } catch (error) {
        resolve({
          valid: false,
          reason: `Token validation failed: ${error.message}`,
          token: null,
        })
      }
    })
  })
}

export async function logoutUser() {
  await signOut(auth)
}
