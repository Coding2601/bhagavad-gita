<!-- Shared button: variants, loading state, optional icon slot. -->
<template>
  <button
    class="base-button"
    :class="[
      `base-button--${variant}`,
      { 'base-button--loading': loading, 'base-button--corners-md': corners === 'md' },
    ]"
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : 'false'"
  >
    <span class="base-button__content" :class="{ 'base-button__content--hidden': loading }">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="loading" class="base-button__spinner" aria-hidden="true" />
  </button>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'button',
    validator: (v) => ['button', 'submit', 'reset'].includes(v),
  },
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'saffron'].includes(v),
  },
  label: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  /** pill (default) or md (~8px) for form-style CTAs */
  corners: {
    type: String,
    default: 'pill',
    validator: (v) => ['pill', 'md'].includes(v),
  },
})
</script>

<style scoped lang="scss">
.base-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: var(--auth-button-height);
  padding: 0 var(--space-5);
  border: none;
  border-radius: var(--radius-pill);
  font-weight: 600;
  font-size: 0.9375rem;
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.2s ease,
    opacity 0.2s ease,
    box-shadow 0.2s ease;
}

.base-button--corners-md {
  border-radius: 8px;
}

.base-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
  transform: none;
}

.base-button--primary {
  background: var(--color-primary);
  color: #fff;
  box-shadow: 0 6px 16px rgba(15, 58, 138, 0.22);
}

.base-button--primary:hover:not(:disabled) {
  background: var(--color-primary-700);
  transform: translateY(-1px);
}

.base-button--primary:active:not(:disabled) {
  transform: translateY(0);
}

.base-button--secondary {
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-border);
  box-shadow: none;
}

.base-button--secondary:hover:not(:disabled) {
  background: rgba(15, 58, 138, 0.06);
  border-color: var(--color-primary);
}

/* Golden / saffron CTA — pairs with Krishna–Arjuna artwork */
.base-button--saffron {
  border-radius: 12px;
  background: linear-gradient(180deg, #f0b429 0%, var(--signup-accent) 48%, #c5850c 100%);
  color: var(--signup-accent-text-on);
  box-shadow:
    0 4px 0 rgba(166, 111, 10, 0.45),
    0 12px 28px rgba(225, 154, 15, 0.38);
  font-weight: 700;
}

.base-button--saffron:hover:not(:disabled) {
  background: linear-gradient(180deg, #f5c03d 0%, #e8a51a 50%, var(--signup-accent-hover) 100%);
  transform: translateY(-1px);
  box-shadow:
    0 4px 0 rgba(166, 111, 10, 0.4),
    0 14px 32px rgba(225, 154, 15, 0.42);
}

.base-button--saffron:active:not(:disabled) {
  transform: translateY(1px);
  box-shadow:
    0 2px 0 rgba(166, 111, 10, 0.5),
    0 6px 16px rgba(225, 154, 15, 0.3);
}

.base-button--saffron .base-button__spinner {
  border-color: rgba(28, 20, 8, 0.25);
  border-top-color: var(--signup-accent-text-on);
}

.base-button__content {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
}

.base-button__content--hidden {
  visibility: hidden;
}

.base-button__spinner {
  position: absolute;
  width: 22px;
  height: 22px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: base-button-spin 0.65s linear infinite;
}

.base-button--secondary .base-button__spinner {
  border-color: rgba(15, 58, 138, 0.25);
  border-top-color: var(--color-primary);
}

@keyframes base-button-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
