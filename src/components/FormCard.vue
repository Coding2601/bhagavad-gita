<!-- Auth card shell: brand, title slot, body, footer (login/signup/forgot). -->
<template>
  <section
    class="form-card"
    :class="`form-card--${variant}`"
    aria-labelledby="form-card-title"
  >
    <header v-if="title || subtitle || $slots.title || $slots.subtitle || $slots.brand" class="form-card__header">
      <p v-if="$slots.brand" class="form-card__brand">
        <slot name="brand" />
      </p>
      <h1 v-if="title || $slots.title" id="form-card-title" class="form-card__title">
        <slot name="title">{{ title }}</slot>
      </h1>
      <p v-if="subtitle || $slots.subtitle" class="form-card__subtitle">
        <slot name="subtitle">{{ subtitle }}</slot>
      </p>
    </header>
    <div class="form-card__body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="form-card__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: '',
  },
  /** elevated | plain | signup (Gita Wisdom card on beige panel) */
  variant: {
    type: String,
    default: 'elevated',
    validator: (v) => ['elevated', 'plain', 'signup'].includes(v),
  },
})
</script>

<style scoped lang="scss">
.form-card {
  width: 100%;
  max-width: var(--auth-card-max-width);
  margin: 0 auto;
  padding: var(--auth-card-padding-mobile);
  background: var(--color-card);
  border-radius: var(--auth-card-radius);
  box-shadow: var(--auth-card-shadow);
}

@media (min-width: 480px) {
  .form-card {
    padding: var(--auth-card-padding);
  }
}

.form-card__header {
  margin-bottom: var(--space-6);
  text-align: center;
}

.form-card__brand {
  margin: 0 0 var(--space-4);
  font-family: var(--font-serif, Georgia, serif);
  font-size: var(--signup-brand-size, 1.125rem);
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--signup-brand-color, var(--color-text));
  line-height: 1.2;
}

.form-card__title {
  margin: 0 0 var(--space-2);
  font-size: var(--auth-title-size);
  font-weight: var(--auth-title-weight);
  letter-spacing: var(--auth-title-tracking);
  color: var(--color-text);
  line-height: 1.2;
}

.form-card__subtitle {
  margin: 0;
  font-size: var(--auth-subtitle-size);
  line-height: var(--auth-subtitle-line-height);
  color: var(--color-text-muted);
}

.form-card__body {
  display: flex;
  flex-direction: column;
  gap: var(--auth-field-gap);
}

.form-card__footer {
  margin-top: var(--space-6);
  text-align: center;
  font-size: var(--auth-footer-size);
  color: var(--color-text-muted);
}

.form-card--plain {
  max-width: none;
  margin: 0;
  padding: 0;
  background: transparent;
  border-radius: 0;
  box-shadow: none;
}

.form-card--plain .form-card__header {
  text-align: left;
  margin-bottom: var(--space-7);
}

.form-card--plain .form-card__title {
  color: var(--signup-title-color, var(--color-text));
}

.form-card--plain .form-card__subtitle {
  color: var(--signup-subtitle-color, var(--color-text-muted));
}

.form-card--plain .form-card__footer {
  text-align: left;
  margin-top: var(--space-7);
}

/* Final mockup: white card, 20px radius, serif headings */
.form-card--signup {
  max-width: var(--signup-card-max-width, 440px);
  border-radius: var(--signup-card-radius, 20px);
  padding: var(--signup-card-padding-mobile, 28px 24px 32px);
  box-shadow:
    0 22px 56px rgba(8, 24, 51, 0.09),
    0 0 0 1px rgba(8, 24, 51, 0.04);
}

@media (min-width: 480px) {
  .form-card--signup {
    padding: var(--signup-card-padding, 40px 40px 36px);
  }
}

.form-card--signup .form-card__header {
  margin-bottom: var(--signup-header-gap, 28px);
}

.form-card--signup .form-card__brand {
  margin-bottom: var(--space-3);
  font-size: 1.1875rem;
  font-weight: 600;
  color: var(--signup-brand-color);
}

.form-card--signup .form-card__title {
  font-family: var(--font-serif, Georgia, serif);
  font-size: var(--signup-page-title-size, clamp(1.75rem, 3.2vw, 2.125rem));
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--signup-brand-color);
  margin-bottom: 0;
}

.form-card--signup .form-card__footer {
  margin-top: var(--signup-footer-margin, 28px);
}
</style>
