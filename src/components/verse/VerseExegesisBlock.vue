<!-- Commentary / exegesis paragraphs with optional loading skeleton. -->
<template>
  <div class="verse-exegesis">
    <h3 class="verse-exegesis__heading">Commentary</h3>
    <div v-if="loading" class="verse-exegesis__loading" aria-busy="true" aria-label="Loading commentary">
      <span v-for="n in 4" :key="n" class="verse-exegesis__skeleton-line" :style="{ width: lineWidths[n - 1] }" />
    </div>
    <div v-else class="verse-exegesis__body">
      <p v-for="(para, idx) in paragraphs" :key="idx">{{ para }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  paragraphs: {
    type: Array,
    required: true,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const lineWidths = ['100%', '97%', '88%', '62%']
</script>

<style scoped lang="scss">
.verse-exegesis {
  width: 100%;
  min-width: 0;
}

.verse-exegesis__heading {
  margin: 0 0 10px;
  font-family: var(--font-sans);
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--verse-muted, #6b6b6b);
}

.verse-exegesis__body {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.verse-exegesis__body p {
  margin: 0;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--verse-muted, #6b6b6b);
}

@keyframes verse-ex-shimmer {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}

.verse-exegesis__loading {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.verse-exegesis__skeleton-line {
  display: block;
  height: 1em;
  border-radius: 6px;
  background: linear-gradient(90deg, #e0dcd4 0%, #efeae4 45%, #e0dcd4 90%);
  background-size: 200% 100%;
  animation: verse-ex-shimmer 1.15s ease-in-out infinite;
}
</style>
