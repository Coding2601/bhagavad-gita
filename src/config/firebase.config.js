/**
 * Firebase web client configuration.
 * All values MUST be provided via environment variables (VITE_*).
 * Create a .env file in project root with your Firebase project settings.
 *
 * Required environment variables:
 * - VITE_FIREBASE_API_KEY
 * - VITE_FIREBASE_AUTH_DOMAIN
 * - VITE_FIREBASE_PROJECT_ID
 * - VITE_FIREBASE_STORAGE_BUCKET
 * - VITE_FIREBASE_MESSAGING_SENDER_ID
 * - VITE_FIREBASE_APP_ID
 *
 * @see https://vitejs.dev/guide/env-and-mode.html
 * @see https://firebase.google.com/docs/web/setup
 */
function getFirebaseConfig() {
  const config = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  }

  // Validate that all required config values are present
  const missingKeys = Object.entries(config)
    .filter(([_, value]) => !value)
    .map(([key]) => key)

  if (missingKeys.length > 0) {
    console.error('[Firebase] Missing required environment variables:', missingKeys)
    console.error('[Firebase] Please check your .env file and ensure all VITE_FIREBASE_* variables are set.')
  }

  return config
}

export const firebaseConfig = getFirebaseConfig()
