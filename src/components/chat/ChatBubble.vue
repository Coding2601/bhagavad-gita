<!-- User vs assistant message styling in thread. -->
<template>
  <div class="chat-bubble" :class="role">
    <p>{{ body }}</p>
  </div>
</template>

<script setup>
defineProps({
  author: {
    type: String,
    default: '',
  },
  body: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: 'assistant',
  },
})
</script>

<style scoped lang="scss">
.chat-bubble {
  border: 1px solid #e8eef8;
  border-radius: var(--radius-md);
  padding: var(--space-4);
  background: #fff;
  max-width: min(720px, 100%);
}

.chat-bubble.user {
  background: #0f3a8a;
  border-color: #0f3a8a;
  color: #fff;
}

p {
  margin: 0;
  font-size: 16px;
  line-height: 1.45;
}

@media (max-width: 960px) {
  p {
    font-size: 16px;
  }
}
</style>
