/**
 * Global Firebase Auth user state: single onAuthStateChanged subscription, shared authUser ref.
 */
import { ref } from 'vue'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '@/utils/firebaseAuth.js'

/** Current Firebase user (null when signed out). */
export const authUser = ref(null)

let started = false

/** Attach a single global auth listener (call once at app bootstrap). */
export function initAuthStateListener() {
  if (started) return
  started = true
  onAuthStateChanged(auth, (user) => {
    authUser.value = user
  })
}
