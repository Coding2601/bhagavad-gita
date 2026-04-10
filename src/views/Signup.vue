<!-- Public route /signup — register, profile displayName, email verification. -->
<template>
  <div class="signup-page">
    <aside class="signup-page__hero" aria-hidden="true">
      <img class="signup-page__hero-img" src="/signup.png" alt="" width="1080" height="1920" decoding="async"
        fetchpriority="high" />
    </aside>

    <div class="signup-page__panel">
      <div class="signup-page__panel-inner">
        <FormCard variant="signup">
          <template #brand>Gita Wisdom</template>
          <template #title>Create Account</template>

          <form class="signup-page__form" novalidate @submit.prevent="handleSubmit">
            <div class="signup-page__row signup-page__row--split">
              <InputField v-model="form.firstName" name="firstName" label="First Name" type="text"
                autocomplete="given-name" placeholder="First name" required :required-mark="false"
                :error-message="fieldError('firstName')" @blur="() => touch('firstName')" />
              <InputField v-model="form.lastName" name="lastName" label="Last Name" type="text"
                autocomplete="family-name" placeholder="Last name" required :required-mark="false"
                :error-message="fieldError('lastName')" @blur="() => touch('lastName')" />
            </div>

            <InputField v-model="form.email" name="email" label="Email Address" type="email" autocomplete="email"
              placeholder="you@example.com" leading-icon="email" required :required-mark="false"
              :error-message="fieldError('email')" @blur="() => touch('email')" />
            <InputField v-model="form.password" name="password" label="Password" type="password"
              autocomplete="new-password" placeholder="Enter password" leading-icon="lock" required
              :required-mark="false" :error-message="fieldError('password')" @blur="() => touch('password')" />
            <InputField v-model="form.confirmPassword" name="confirmPassword" label="Confirm Password" type="password"
              autocomplete="new-password" placeholder="Confirm password" leading-icon="shield" required
              :required-mark="false" :error-message="fieldError('confirmPassword')"
              @blur="() => touch('confirmPassword')" />

            <BaseButton type="submit" class="signup-page__submit" variant="primary" corners="md"
              :disabled="!isFormValid" :loading="submitting">
              Sign Up <span class="signup-page__btn-arrow" aria-hidden="true">→</span>
            </BaseButton>
          </form>

          <template #footer>
            <p class="signup-page__footer-line">
              Already have an account?
              <RouterLink class="signup-page__link" :to="{ name: 'login' }">Sign In</RouterLink>
            </p>
          </template>
        </FormCard>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * Creates Firebase user, sets displayName, sends verification email, redirects to login.
 */
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import FormCard from '@/components/FormCard.vue'
import InputField from '@/components/InputField.vue'
import {
  getSignupErrors,
  isSignupFormValid,
} from '@/composables/useSignupValidation.js'

import { auth } from '@/utils/firebaseAuth.js'
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth'

const AUTH_SCROLL_CLASS = 'auth-route-scroll'

const router = useRouter()

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const touched = reactive({
  firstName: false,
  lastName: false,
  email: false,
  password: false,
  confirmPassword: false,
})

const submitAttempted = ref(false)
const submitting = ref(false)

const snapshot = computed(() => ({ ...form }))

const isFormValid = computed(() => isSignupFormValid(snapshot.value))

function touch(field) {
  touched[field] = true
}

function fieldError(field) {
  if (!touched[field] && !submitAttempted.value) return ''
  return getSignupErrors(snapshot.value)[field] || ''
}

async function handleSubmit() {
  submitAttempted.value = true
  Object.keys(touched).forEach((k) => {
    touched[k] = true
  })

  const errors = getSignupErrors(snapshot.value)
  if (Object.values(errors).some(Boolean)) return

  submitting.value = true

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      form.email.trim(),
      form.password
    )

    // ✅ Store name in Firebase Auth
    await updateProfile(userCredential.user, {
      displayName: `${form.firstName} ${form.lastName}`
    })

    await sendEmailVerification(userCredential.user)

    alert("Signup successful! Please verify your email.")

    await router.push('/')

  } catch (error) {
    console.error("Signup error:", error.message)
    alert(error.message)
  } finally {
    submitting.value = false
  }

  /*const payload = {
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    email: form.email.trim(),
    password: form.password,
  }

  window.setTimeout(() => {
    console.log('[signup] success', payload)
    submitting.value = false
  }, 900)*/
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
.signup-page {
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
  min-height: 100%;
  min-height: 100dvh;
  background: var(--signup-panel-bg);
}

.signup-page__hero {
  position: relative;
  flex: 0 0 auto;
  width: 100%;
  min-height: var(--signup-hero-min-height-sm);
  overflow: hidden;
  background: #0d0805;
}

.signup-page__hero-img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 20%;
}

.signup-page__panel {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-7) var(--space-5) var(--space-8);
  background-color: var(--signup-panel-bg);
  background-image: radial-gradient(rgba(10, 31, 68, 0.045) 1px, transparent 0);
  background-size: 14px 14px;
}

.signup-page__panel-inner {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  display: flex;
  justify-content: center;
}

.signup-page__form {
  display: flex;
  flex-direction: column;
  gap: var(--auth-field-gap);
  margin: 0;
}

.signup-page__row--split {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--auth-field-gap);
}

@media (min-width: 420px) {
  .signup-page__row--split {
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
}

.signup-page__row--split>* {
  min-width: 0;
}

:deep(.signup-page__submit) {
  margin-top: 8px;
  font-weight: 500;
  box-shadow: 0 8px 20px rgba(10, 31, 68, 0.2);
}

.signup-page__btn-arrow {
  margin-left: 6px;
  font-weight: 500;
}

.signup-page__footer-line {
  margin: 0;
  line-height: 1.55;
  font-size: 0.875rem;
  color: #5c5c5c;
}

.signup-page__link {
  margin-left: 6px;
  color: var(--signup-link-color);
  font-weight: 700;
  text-decoration: none;
}

.signup-page__link:hover {
  color: var(--signup-link-hover);
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (min-width: 768px) {
  .signup-page {
    flex-direction: row;
    align-items: stretch;
  }

  .signup-page__hero {
    flex: 0 0 50%;
    width: 50%;
    max-width: 50%;
    min-height: 100dvh;
  }

  .signup-page__panel {
    flex: 0 0 50%;
    width: 50%;
    max-width: 50%;
    min-height: 100dvh;
    padding: var(--space-8) clamp(20px, 4vw, 48px);
  }
}
</style>
