/**
 * App-wide constants: navigation items, route names, public route allowlist, API paths, storage keys, theme tokens.
 */
// Navigation constants
export const NAV_ITEMS = {
  PRIMARY: [
    { id: 'home', label: 'Home', icon: 'dashboard', to: '/home' },
    { id: 'grid', label: 'All Chapters', icon: 'book-open', to: '/grid' },
    { id: 'random', label: 'Random Verse', icon: 'dice', to: '/random' },
    { id: 'saved', label: 'Saved Items', icon: 'bookmark', to: '/saved' },
  ],
  LEARNING: [
    { id: 'guides', label: 'Guides', icon: 'file-text' },
    { id: 'audio', label: 'Audio', icon: 'headphones' },
  ],
}

// Route names
export const ROUTES = {
  HOME: 'home',
  GRID: 'grid',
  SAVED: 'saved',
  VERSE: 'verse',
  LOGIN: 'login',
  SIGNUP: 'signup',
  RANDOM: 'random',
  FORGOT_PASSWORD: 'forgot-password',
}

/** Routes that do not require a verified, valid Firebase session */
export const AUTH_PUBLIC_ROUTE_NAMES = [
  ROUTES.LOGIN,
  ROUTES.SIGNUP,
  ROUTES.FORGOT_PASSWORD,
]

/**
 * Backend API configuration.
 * Development: https://localhost:8000
 * Production:  https://gita-esbz.onrender.com
 * Can be overridden via VITE_API_BASE_URL env variable.
 */
const isDev = import.meta.env.DEV
const DEFAULT_API_URL = isDev ? 'http://localhost:8000' : 'https://gita-esbz.onrender.com'

export const API = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || DEFAULT_API_URL,
  USER_LOGIN_PATH: '/user/login/',
  /** GET `/getVerse/:chapter/:verse` — verse payload from backend */
  getVersePath: (chapter, verse) => `/getVerse/${chapter}/${verse}`,
  ADD_BOOKMARK: '/manager/add_bookmark/',
  REMOVE_BOOKMARK: '/manager/remove_bookmark/',
  ADD_FAVORITE: '/manager/add_favourite/',
  REMOVE_FAVORITE: '/manager/remove_favourite/',
  GET_BOOKMARKS: '/manager/get_bookmark',
  GET_FAVORITES: '/manager/get_favourite',
  CHAT_WITH_AGENT: '/agent/chat/',
}

// App metadata
export const APP_CONFIG = {
  NAME: 'Bhagavad Gita',
  TAGLINE: 'Spiritual Wisdom',
  BRAND: 'Gita Wisdom',
}

// Local storage keys
export const STORAGE_KEYS = {
  BOOKMARKS: 'gita_bookmarks',
  FAVORITES: 'gita_favorites',
  USER_PREFERENCES: 'gita_user_prefs',
  LAST_VIEWED_CHAPTER: 'gita_last_viewed_chapter',
  CACHED_VERSES: 'gita_cached_verses',
}

// UI Constants
export const UI = {
  SIDEBAR: {
    WIDTH_EXPANDED: '260px',
    WIDTH_COLLAPSED: '60px',
    WIDTH_MOBILE: '84px',
    BREAKPOINT: 920,
  },
  HEADER: {
    HEIGHT: '64px',
  },
  TRANSITION: {
    DEFAULT: '0.25s ease',
    SMOOTH: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  },
}

// Color scheme constants for consistent theming
export const COLORS = {
  PRIMARY: '#0f3a8a',
  PRIMARY_700: '#0a2f74',
  BACKGROUND: '#fcfcfa',
  SIDEBAR: '#f6f1e7',
  HEADER_BG: '#ffffff',
  TEXT: '#081833',
  TEXT_MUTED: '#667085',
  BORDER: '#e8ecf4',
  CARD: '#ffffff',
  SHADOW: 'rgba(13, 39, 80, 0.08)',
  /** Verse detail page (aligned with verse.html template) */
  VERSE_BG: '#fdf9f4',
  VERSE_CARD: '#f6f3eb',
  VERSE_NAV_PANEL: '#f0ece4',
  VERSE_TEXT_DARK: '#2d2d2d',
  VERSE_TEXT_MUTED: '#6b6b6b',
  VERSE_ACCENT_NAV: '#0a1931',
}

/** Default illustration when a chapter has no specific asset */
export const VERSE_DEFAULT_ILLUSTRATION = '/signin.png'

/**
 * Chapter hero images: place files under `public/chapter_images/`.
 * Default pattern: `1.png`, `2.png`, … for chapters 1–18.
 */
export const CHAPTER_IMAGES = {
  BASE_PATH: '/chapter_images',
  /** Use `{n}` for chapter number */
  FILE_PATTERN: '{n}.jpg',
  FALLBACK: VERSE_DEFAULT_ILLUSTRATION,
}

// Font families
export const FONTS = {
  SANS: '"Inter", "Segoe UI", Arial, sans-serif',
  SERIF: '"Playfair Display", Georgia, "Times New Roman", serif',
}

// Responsive breakpoints
export const BREAKPOINTS = {
  MOBILE: 480,
  TABLET: 768,
  DESKTOP: 1024,
  LARGE: 1280,
}
