<!-- Home chat starter prompt; emits full description on click. -->
<template>
  <BaseCard
    custom-class="suggestion-card"
    padding="var(--space-4) var(--space-6) var(--space-5) var(--space-5)"
    @click="$emit('select', description)"
  >
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
  </BaseCard>
</template>

<script setup>
import BaseCard from '@/components/cards/BaseCard.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})

defineEmits(['select'])
</script>

<style scoped lang="scss">
:deep(.suggestion-card) {
  min-height: 112px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

:deep(.suggestion-card:hover) {
  transform: translateY(-1px);
  box-shadow: 0 14px 32px rgba(13, 39, 80, 0.12);
}

h3 {
  margin: 0 0 var(--space-2);
  color: #94a0b2;
  font-size: 15px;
  font-weight: 600;
}

p {
  margin: 0;
  font-size: 16px;
  line-height: 1.35;
}

@media (max-width: 960px) {
  p {
    font-size: 18px;
  }
}
</style>