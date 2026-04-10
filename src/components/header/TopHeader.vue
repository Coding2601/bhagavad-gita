<!-- App title strip + HeaderActions (used on home, grid, verse, saved, etc.). -->
<template>
  <header class="top-header">
    <div class="brand-wrap">
      <div class="logo-badge">
        <BaseIcon name="message-square" size="16" />
      </div>
      <div class="header-copy">
        <h1>Bhagavad Gita</h1>
        <p>Spiritual Wisdom</p>
      </div>
    </div>
    <HeaderActions />
  </header>
</template>

<script setup>
import BaseIcon from '@/components/ui/BaseIcon.vue'
import HeaderActions from '@/components/header/HeaderActions.vue'
</script>

<style scoped lang="scss">
.top-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-6);
  border-bottom: 1px solid #f0f3f8;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fb 100%);
  box-shadow: 0 2px 8px rgba(8, 24, 51, 0.04);
  position: sticky;
  top: 0;
  z-index: 100;
}

.brand-wrap {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
}

.logo-badge {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  background: var(--color-primary);
  color: #fff;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.header-copy h1 {
  margin: 0;
  font-size: 17px;
  line-height: 1.15;
  font-family: var(--font-sans);
  font-weight: 600;
  color: var(--color-text);
}

.header-copy p {
  margin: 2px 0 0;
  color: var(--color-text-muted);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-family: var(--font-sans);
}

@media (max-width: 960px) {
  .top-header {
    padding: var(--space-3) var(--space-4);
  }
}
</style>