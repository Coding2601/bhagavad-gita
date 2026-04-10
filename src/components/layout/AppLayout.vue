<!-- Home layout: sidebar + main chat; calls agent API with Firebase user name. -->
<template>
  <div class="layout-shell">
    <Sidebar
      :primary-items="primaryNavItems"
      :learning-items="learningNavItems"
      :active-item="activeMenu"
      :collapsed="isSidebarCollapsed"
      @toggle-collapse="isSidebarCollapsed = !isSidebarCollapsed"
    />
    <MainContent
      :suggestions="suggestions"
      :chat-message="welcomeMessage"
      :chat-messages="chatMessages"
      :chat-input="chatInput"
      :sidebar-collapsed="isSidebarCollapsed"
      :is-sending="isSending"
      @update:chat-input="chatInput = $event"
      @submit-chat="handleChatSubmit"
      @regenerate="handleRegenerate"
    />
  </div>
</template>

<script setup>
/**
 * Chat state, suggestions, agent calls (prompt + optional REGENERATION prefix + user display name).
 */
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from '@/components/sidebar/Sidebar.vue'
import MainContent from '@/components/layout/MainContent.vue'
import { NAV_ITEMS } from '@/utils/constants.js'
import { authUser } from '@/auth/authState.js'
import { chatWithAgent } from '@/api/agentApi.js'

const route = useRoute()
const chatInput = ref('')
const isSidebarCollapsed = ref(true)
const isSending = ref(false)
const chatMessages = ref([])
const activeMenu = computed(() => route.name || 'home')

const primaryNavItems = NAV_ITEMS.PRIMARY

const learningNavItems = NAV_ITEMS.LEARNING

const suggestions = [
  {
    title: 'Dharma & Duty',
    description: 'How do I find my true purpose in life according to the Gita?',
  },
  {
    title: 'Peace of Mind',
    description: 'Explain the verses on controlling the mind and finding inner calm.',
  },
]

const welcomeMessage = {
  author: 'KRISHNA AI',
  body: 'Namaste! I am here to help you navigate the profound teachings of the Gita. What aspect of life, duty, or spirituality shall we explore today?',
}

/** Display name from Firebase Auth (same rules as profile card). */
const userDisplayName = computed(() => {
  const u = authUser.value
  if (!u) return ''
  const name = u.displayName?.trim()
  if (name) return name
  const email = u.email || ''
  return email.split('@')[0] || ''
})

function findUserPromptBeforeAssistant(assistantId) {
  const list = chatMessages.value
  const idx = list.findIndex((m) => m.id === assistantId)
  if (idx <= 0) return null
  for (let i = idx - 1; i >= 0; i -= 1) {
    if (list[i].role === 'user') return list[i].body
  }
  return null
}

async function handleRegenerate(assistantMessage) {
  const userText = findUserPromptBeforeAssistant(assistantMessage.id)
  if (!userText || isSending.value) return
  isSending.value = true
  try {
    const reply = await sendPromptToEndpoint(userText, { regeneration: true })
    const ix = chatMessages.value.findIndex((m) => m.id === assistantMessage.id)
    if (ix !== -1) {
      chatMessages.value[ix] = { ...chatMessages.value[ix], body: reply }
    }
  } finally {
    isSending.value = false
  }
}

async function handleChatSubmit(value) {
  const userPrompt = value.trim()
  if (!userPrompt || isSending.value) return

  chatMessages.value.push({
    id: `${Date.now()}-user`,
    role: 'user',
    body: userPrompt,
  })

  chatInput.value = ''
  isSending.value = true

  try {
    const assistantReply = await sendPromptToEndpoint(userPrompt)
    chatMessages.value.push({
      id: `${Date.now()}-assistant`,
      role: 'assistant',
      body: assistantReply,
    })
  } finally {
    isSending.value = false
  }
}

async function sendPromptToEndpoint(userText, { regeneration = false } = {}) {
  let prompt = `${userText}`
  if (regeneration) {
    prompt = `[REGENERATION_REQUEST] ${prompt}`
  }

  try {
    const data = await chatWithAgent({
      prompt,
      userName: userDisplayName.value || undefined,
    })
    if (data && typeof data.message === 'string' && data.message.trim()) {
      return String(data.message).trim()
    }
  } catch (e) {
    console.warn('[chat] agent request failed', e)
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        regeneration
          ? `Unable to regenerate response. The AI service is currently unavailable. Please try again later.`
          : `Unable to generate response. The AI service is currently unavailable. Please try again later.`,
      )
    }, 1100)
  })
}
</script>

<style scoped lang="scss">
.layout-shell {
  display: flex;
  height: 100vh;
  width: 100%;
  background: var(--color-background);
  overflow: hidden;
}
</style>
