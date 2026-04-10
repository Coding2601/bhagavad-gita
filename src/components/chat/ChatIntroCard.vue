<!-- Welcome-state Krishna AI intro bubble on home. -->
<template>
  <section class="intro-card">
    <div class="intro-head">
      <BaseAvatar initials="K" size="32" />
      <span>KRISHNA AI</span>
    </div>
    <ChatBubble :author="message.author" :body="message.body" />
    <!-- <ActionLinks :actions="actions" /> -->
  </section>
</template>

<script setup>
import BaseAvatar from '@/components/ui/BaseAvatar.vue'
import ChatBubble from '@/components/chat/ChatBubble.vue'
// import ActionLinks from '@/components/chat/ActionLinks.vue'

const actions = [
  { id: 'copy', label: 'Copy', icon: 'copy' },
  { id: 'regenerate', label: 'Regenerate', icon: 'refresh' },
]

defineProps({
  message: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.intro-card {
  max-width: 780px;
  margin: 0 auto;
}

.intro-head {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.intro-head span {
  color: var(--color-primary);
  font-size: 12px;
  letter-spacing: 0.2em;
  font-weight: 700;
}
</style>
