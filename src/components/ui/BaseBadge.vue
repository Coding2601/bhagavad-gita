<!-- Small pill label (rare UI accents). -->
<template>
  <span class="base-badge">{{ text }}</span>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.base-badge {
  color: #8f9bad;
  font-size: 12px;
}
</style>
