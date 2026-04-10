<!-- Top bar actions (e.g. New Chat → full reload of /home). -->
<template>
  <div class="header-actions">
    <!-- <IconButton icon="bell" variant="ghost" /> -->
    <PrimaryButton v-if="showNewChat" label="New Chat" @click="handleNewChat" icon="sparkles" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PrimaryButton from '@/components/header/PrimaryButton.vue'
// import IconButton from '@/components/chat/IconButton.vue'

const route = useRoute()
const showNewChat = computed(() => route.path === '/home')

function handleNewChat() {
  window.location.assign('/home')
}
</script>

<style scoped lang="scss">
.header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}
</style>
