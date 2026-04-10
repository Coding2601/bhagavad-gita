<!-- Public route / — Firebase sign-in + optional backend user sync. -->
<template>
  <div class="login-page">
    <aside class="login-page__hero" aria-hidden="true">
      <img class="login-page__hero-img" src="/signin.jpg" alt="" width="1080" height="1920" decoding="async"
        fetchpriority="high" />
    </aside>

    <div class="login-page__panel">
      <div class="login-page__panel-inner">
        <FormCard variant="signup">
          <template #brand>Gita Wisdom</template>
          <template #title>Return to your path of wisdom</template>

          <form class="login-page__form" novalidate @submit.prevent="handleSubmit">
            <InputField v-model="form.email" name="email" label="Email Address" type="email" autocomplete="email"
              placeholder="you@example.com" leading-icon="email" required :required-mark="false"
              :error-message="fieldError('email')" @blur="() => touch('email')" />

            <div class="login-page__password-block">
              <InputField v-model="form.password" name="password" label="Password" type="password"
                autocomplete="current-password" placeholder="Enter password" leading-icon="lock" required
                :required-mark="false" :error-message="fieldError('password')" @blur="() => touch('password')" />
              <div class="login-page__forgot-row">
                <RouterLink class="login-page__forgot" :to="{ name: 'forgot-password' }">
                  Forgot Password?
                </RouterLink>
              </div>
            </div>

            <BaseButton type="submit" class="login-page__submit" variant="primary" corners="md" :disabled="!isFormValid"
              :loading="submitting">
              Sign In <span class="login-page__btn-arrow" aria-hidden="true">→</span>
            </BaseButton>
          </form>

          <template #footer>
            <p class="login-page__footer-line">
              Don't have an account?
              <RouterLink class="login-page__link" :to="{ name: 'signup' }">Sign Up</RouterLink>
            </p>
          </template>
        </FormCard>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * Validates form, signs in with Firebase, syncs backend /user/login/, navigates to /home or redirect query.
 */
import { computed, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import FormCard from '@/components/FormCard.vue'
import InputField from '@/components/InputField.vue'
import { getLoginErrors, isLoginFormValid } from '@/composables/useLoginValidation.js'

import { auth, getFirebaseToken, logoutUser } from '@/utils/firebaseAuth.js'
import { signInWithEmailAndPassword, sendEmailVerification } from 'firebase/auth'
import axios from 'axios'
import { API } from '@/utils/constants.js'

const form = reactive({
  email: '',
  password: '',
})

const route = useRoute()
const router = useRouter()

const touched = reactive({
  email: false,
  password: false,
})

const submitAttempted = ref(false)
const submitting = ref(false)

const snapshot = computed(() => ({ ...form }))
const isFormValid = computed(() => isLoginFormValid(snapshot.value))

function touch(field) {
  touched[field] = true
}

function fieldError(field) {
  if (!touched[field] && !submitAttempted.value) return ''
  return getLoginErrors(snapshot.value)[field] || ''
}

function parseFirebaseError(code) {
  switch (code) {
    case 'auth/user-not-found':
      return 'No account found with this email.'
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.'
    case 'auth/invalid-email':
      return 'Invalid email address format.'
    case 'auth/user-disabled':
      return 'This account has been disabled.'
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later.'
    case 'auth/invalid-credential':
      return 'Invalid credentials.'
    default:
      return 'An error occurred. Please try again.'
  }
}

async function handleSubmit() {
  submitAttempted.value = true
  Object.keys(touched).forEach((k) => {
    touched[k] = true
  })

  const errors = getLoginErrors(snapshot.value)
  if (Object.values(errors).some(Boolean)) return

  submitting.value = true

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      form.email.trim(),
      form.password
    )
    const user = userCredential.user
    if (user.emailVerified) {
      const token = await getFirebaseToken(true)

      try {
        await axios.post(
          `${API.BASE_URL}${API.USER_LOGIN_PATH}`,
          {
            uid: user.uid,
            email: user.email,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
          },
        )
      } catch (syncErr) {
        console.warn('[login] Backend sync failed (session is still active in the app):', syncErr?.message || syncErr)
      }

      const nextPath =
        typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
          ? route.query.redirect
          : '/home'
      await router.push(nextPath)
    } else {
      await sendEmailVerification(user)

      alert(
        `Your email is not verified. Verification email sent to ${user.email}`
      )

      await logoutUser()
    }

  } catch (error) {
    console.error('Login error:', error)
    const code = error?.code
    if (typeof code === 'string' && code.startsWith('auth/')) {
      alert(parseFirebaseError(code))
    } else if (error?.response) {
      alert('We could not sync with the server. You are signed in; try refreshing, or try again later.')
    } else {
      alert(error?.message || 'An error occurred. Please try again.')
    }
  } finally {
    submitting.value = false
  }

  /*const payload = {
    email: form.email.trim(),
    password: form.password,
  }

  window.setTimeout(() => {
    console.log('[login] success', payload)
    submitting.value = false
  }, 900)*/
}

</script>

<style scoped lang="scss">
.login-page {
  --color-primary: #0a1f44;
  --color-primary-700: #07152e;
  --auth-label-color: #3d3d3d;
  --auth-input-icon-color: #5a5a5a;
  --auth-field-gap: 22px;
  --auth-input-height: 48px;
  --auth-input-radius: 8px;
  --auth-input-padding-x: 14px;
  --auth-input-border: 1px solid #d8d4cf;
  --auth-input-border-focus: 2px solid #0a1f44;
  --auth-label-size: 0.8125rem;
  --auth-label-weight: 500;
  --auth-button-height: 48px;

  display: flex;
  flex-direction: column;
  height: 100dvh;
  max-height: 100dvh;
  overflow: hidden;
  background: var(--signup-panel-bg);
}

.login-page__hero {
  position: relative;
  flex: 0 0 auto;
  width: 100%;
  min-height: var(--signup-hero-min-height-sm);
  overflow: hidden;
  background: #0d0805;
}

.login-page__hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
}

.login-page__panel {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-7) var(--space-5) var(--space-8);
  background-color: var(--signup-panel-bg);
  background-image: radial-gradient(rgba(10, 31, 68, 0.045) 1px, transparent 0);
  background-size: 14px 14px;
  overflow: hidden;
}

.login-page__panel-inner {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
}

.login-page__form {
  display: flex;
  flex-direction: column;
  gap: var(--auth-field-gap);
  margin: 0;
}

.login-page__password-block {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.login-page__forgot-row {
  display: flex;
  justify-content: flex-end;
  margin-top: -4px;
}

.login-page__forgot {
  font-size: 0.8125rem;
  font-weight: 500;
  color: #6b6b6b;
  text-decoration: underline;
  text-decoration-color: #c4c4c4;
  text-underline-offset: 4px;
}

.login-page__forgot:hover {
  color: #3d3d3d;
}

:deep(.login-page__submit) {
  margin-top: 8px;
  font-weight: 500;
  box-shadow: 0 8px 20px rgba(10, 31, 68, 0.2);
}

.login-page__btn-arrow {
  margin-left: 6px;
  font-weight: 500;
}

.login-page__footer-line {
  margin: 0;
  line-height: 1.55;
  font-size: 0.875rem;
  color: #5c5c5c;
}

.login-page__link {
  margin-left: 6px;
  color: var(--signup-link-color);
  font-weight: 700;
  text-decoration: none;
}

.login-page__link:hover {
  color: var(--signup-link-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (min-width: 768px) {
  .login-page {
    flex-direction: row;
    align-items: stretch;
  }

  .login-page__hero {
    flex: 0 0 50%;
    width: 50%;
    max-width: 50%;
    min-height: 0;
    height: 100%;
  }

  .login-page__panel {
    flex: 0 0 50%;
    width: 50%;
    max-width: 50%;
    min-height: 0;
    height: 100%;
    padding: var(--space-8) clamp(20px, 4vw, 48px);
  }
}
</style>
