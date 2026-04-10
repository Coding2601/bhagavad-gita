<!-- Circular initials avatar for user and assistant. -->
<template>
  <div class="base-avatar" :style="avatarStyle">
    <span>{{ initials }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  initials: {
    type: String,
    default: 'U',
  },
  size: {
    type: [String, Number],
    default: 40,
  },
})

const avatarStyle = computed(() => ({
  width: `${props.size}px`,
  height: `${props.size}px`,
}))
</script>

<style scoped lang="scss">
.base-avatar {
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  background: #e8eef9;
  color: var(--color-primary);
  font-weight: 700;
  font-size: 13px;
}
</style>
