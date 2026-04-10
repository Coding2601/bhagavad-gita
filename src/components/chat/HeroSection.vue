<!-- Home welcome hero above chat intro. -->
<template>
  <section class="hero">
    <div class="hero-icon">
      <BaseIcon name="message-square" size="32" />
    </div>
    <h2>Ask Krishna AI</h2>
    <p>
      Seek guidance and timeless wisdom from the sacred verses of the Bhagavad Gita through our AI-powered spiritual assistant.
    </p>
  </section>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'
</script>

<style scoped lang="scss">
.hero {
  text-align: center;
  max-width: 760px;
  margin: var(--space-6) auto var(--space-8);
}

.hero-icon {
  width: 66px;
  height: 66px;
  border-radius: var(--radius-lg);
  margin: 0 auto var(--space-4);
  background: #f4f7fd;
  color: var(--color-primary);
  display: grid;
  place-items: center;
}

h2 {
  margin: 0;
  font-size: 52px;
}

p {
  max-width: 640px;
  margin: var(--space-3) auto 0;
  color: var(--color-text-muted);
  font-size: 16px;
  line-height: 1.3;
}

@media (max-width: 960px) {
  h2 {
    font-size: 32px;
  }

  p {
    font-size: 17px;
  }
}
</style>
