<!-- Public route /forgot-password — Firebase sendPasswordResetEmail. -->
<template>
  <div class="forgot-page">
    <aside class="forgot-page__hero" aria-hidden="true">
      <img
        class="forgot-page__hero-img"
        src="/signin.jpg"
        alt=""
        width="1080"
        height="1920"
        decoding="async"
        fetchpriority="high"
      />
    </aside>

    <div class="forgot-page__panel">
      <div class="forgot-page__panel-inner">
        <FormCard variant="signup">
          <template #brand>Gita Wisdom</template>
          <template #title>Reset your password</template>

          <div v-if="resetSent" class="forgot-page__success" role="status">
            <p class="forgot-page__success-lead">
              If an account exists for <strong>{{ submittedEmail }}</strong>, we’ve sent an email with a link to
              choose a new password.
            </p>
            <p class="forgot-page__success-hint">
              Check your inbox and spam folder. The link expires after a short time.
            </p>
            <RouterLink class="forgot-page__primary-link" :to="{ name: 'login' }">Back to Sign In</RouterLink>
            <button type="button" class="forgot-page__text-btn" @click="resetFlow">Use a different email</button>
          </div>

          <form v-else class="forgot-page__form" novalidate @submit.prevent="handleSubmit">
            <p class="forgot-page__intro">
              Enter the email you used to register. We’ll send you a secure link to reset your password.
            </p>

            <InputField
              v-model="form.email"
              name="email"
              label="Email Address"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              leading-icon="email"
              required
              :required-mark="false"
              :error-message="fieldError('email')"
              @blur="() => touch('email')"
            />

            <BaseButton
              type="submit"
              class="forgot-page__submit"
              variant="primary"
              corners="md"
              :disabled="!isFormValid"
              :loading="submitting"
            >
              Send reset link <span class="forgot-page__btn-arrow" aria-hidden="true">→</span>
            </BaseButton>
          </form>

          <template #footer>
            <p class="forgot-page__footer-line">
              Remember your password?
              <RouterLink class="forgot-page__link" :to="{ name: 'login' }">Sign In</RouterLink>
            </p>
          </template>
        </FormCard>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * Sends password reset email; user-not-found handled without leaking account existence.
 */
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import FormCard from '@/components/FormCard.vue'
import InputField from '@/components/InputField.vue'
import { validateEmail } from '@/composables/useSignupValidation.js'
import { auth } from '@/utils/firebaseAuth.js'
import { sendPasswordResetEmail } from 'firebase/auth'

const AUTH_SCROLL_CLASS = 'auth-route-scroll'

const form = reactive({
  email: '',
})

const touched = reactive({
  email: false,
})

const submitAttempted = ref(false)
const submitting = ref(false)
const resetSent = ref(false)
const submittedEmail = ref('')

const snapshot = computed(() => ({ ...form }))

const isFormValid = computed(() => !validateEmail(snapshot.value.email))

function touch(field) {
  touched[field] = true
}

function fieldError(field) {
  if (!touched[field] && !submitAttempted.value) return ''
  if (field === 'email') return validateEmail(snapshot.value.email) || ''
  return ''
}

function parseResetError(code) {
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.'
    case 'auth/missing-email':
      return 'Email is required.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a few minutes and try again.'
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.'
    default:
      return 'Could not send reset email. Please try again later.'
  }
}

function resetFlow() {
  resetSent.value = false
  submittedEmail.value = ''
  form.email = ''
  submitAttempted.value = false
  touched.email = false
}

async function handleSubmit() {
  submitAttempted.value = true
  touched.email = true

  const emailErr = validateEmail(form.email)
  if (emailErr) return

  submitting.value = true
  const trimmed = form.email.trim()
  submittedEmail.value = trimmed

  try {
    await sendPasswordResetEmail(auth, trimmed, {
      url: `${window.location.origin}/`,
      handleCodeInApp: false,
    })
    resetSent.value = true
  } catch (error) {
    const code = error?.code
    if (code === 'auth/user-not-found') {
      resetSent.value = true
    } else {
      console.error('[forgot-password]', error)
      alert(parseResetError(code))
    }
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  document.documentElement.classList.add(AUTH_SCROLL_CLASS)
  document.body.classList.add(AUTH_SCROLL_CLASS)
})

onUnmounted(() => {
  document.documentElement.classList.remove(AUTH_SCROLL_CLASS)
  document.body.classList.remove(AUTH_SCROLL_CLASS)
})
</script>

<style scoped lang="scss">
.forgot-page {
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

.forgot-page__hero {
  position: relative;
  flex: 0 0 auto;
  width: 100%;
  min-height: var(--signup-hero-min-height-sm);
  overflow: hidden;
  background: #0d0805;
}

.forgot-page__hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
}

.forgot-page__panel {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-7) var(--space-5) var(--space-8);
  background-color: var(--signup-panel-bg);
  background-image: radial-gradient(rgba(10, 31, 68, 0.045) 1px, transparent 0);
  background-size: 14px 14px;
  overflow-y: auto;
}

.forgot-page__panel-inner {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
}

.forgot-page__form {
  display: flex;
  flex-direction: column;
  gap: var(--auth-field-gap);
  margin: 0;
}

.forgot-page__intro {
  margin: 0 0 4px;
  font-size: 0.875rem;
  line-height: 1.55;
  color: #5c5c5c;
}

.forgot-page__success {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  text-align: left;
}

.forgot-page__success-lead {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: #3d3d3d;
}

.forgot-page__success-lead strong {
  font-weight: 600;
  color: #1f2937;
  word-break: break-word;
}

.forgot-page__success-hint {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: #6b7280;
}

.forgot-page__primary-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 4px;
  padding: 12px 20px;
  border-radius: var(--auth-input-radius);
  background: var(--color-primary);
  color: #fff !important;
  font-weight: 600;
  font-size: 0.9375rem;
  text-decoration: none;
  text-align: center;
  transition: filter 0.2s ease;
}

.forgot-page__primary-link:hover {
  filter: brightness(1.06);
}

.forgot-page__text-btn {
  align-self: flex-start;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--signup-link-color);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.forgot-page__text-btn:hover {
  color: var(--signup-link-hover);
}

:deep(.forgot-page__submit) {
  margin-top: 8px;
  font-weight: 500;
  box-shadow: 0 8px 20px rgba(10, 31, 68, 0.2);
}

.forgot-page__btn-arrow {
  margin-left: 6px;
  font-weight: 500;
}

.forgot-page__footer-line {
  margin: 0;
  line-height: 1.55;
  font-size: 0.875rem;
  color: #5c5c5c;
}

.forgot-page__link {
  margin-left: 6px;
  color: var(--signup-link-color);
  font-weight: 700;
  text-decoration: none;
}

.forgot-page__link:hover {
  color: var(--signup-link-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (min-width: 768px) {
  .forgot-page {
    flex-direction: row;
    align-items: stretch;
  }

  .forgot-page__hero {
    flex: 0 0 50%;
    width: 50%;
    max-width: 50%;
    min-height: 0;
    height: 100%;
  }

  .forgot-page__panel {
    flex: 0 0 50%;
    width: 50%;
    max-width: 50%;
    min-height: 0;
    height: 100%;
    padding: var(--space-8) clamp(20px, 4vw, 48px);
  }
}
</style>
