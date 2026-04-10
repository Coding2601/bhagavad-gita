/**
 * Application entry: Vue app, Vue Router, global styles, Firebase auth listener, route guard.
 */
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomePage from './pages/HomePage.vue'
import ChapterGridPage from './pages/ChapterGridPage.vue'
import SavedItemsPage from './pages/SavedItemsPage.vue'
import VersePage from './pages/VersePage.vue'
import Signup from './views/Signup.vue'
import Login from './views/Login.vue'
import ForgotPassword from './views/ForgotPassword.vue'
import './styles/base.scss'
import { initAuthStateListener } from './auth/authState.js'
import { authNavigationGuard } from './auth/authGuard.js'
import RandomVeresPage from './pages/RandomVeresPage.vue'

initAuthStateListener()

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/home',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/grid',
      name: 'grid',
      component: ChapterGridPage,
    },
    {
      path: '/saved',
      name: 'saved',
      component: SavedItemsPage,
    },
    {
      path: '/activity',
      redirect: '/saved',
    },
    {
      path: '/verse/:chapter/:verse',
      name: 'verse',
      component: VersePage,
    },
    {
      path: '/random',
      name: 'random',
      component: RandomVeresPage,
    },
    {
      path: '/signup',
      name: 'signup',
      component: Signup,
    },
    {
      path: '/',
      name: 'login',
      component: Login,
    },
    {
      path: '/forgot-password',
      name: 'forgot-password',
      component: ForgotPassword,
    },
  ],
})

router.beforeEach(async (to) => authNavigationGuard(to))

createApp(App).use(router).mount('#app')