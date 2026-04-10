<!-- Main column: welcome state, chat thread, regenerate on latest assistant only, input bar. -->
<template>
  <main class="main-content">
    <TopHeader />
    <section ref="contentScrollRef" class="content-scroll">
      <div class="content-inner">
        <template v-if="showWelcomeState">
          <HeroSection />
          <ChatIntroCard :message="chatMessage" />
          <div class="suggestion-grid">
            <SuggestionCard
              v-for="suggestion in suggestions"
              :key="suggestion.title"
              :title="suggestion.title"
              :description="suggestion.description"
              @select="$emit('update:chatInput', $event)"
            />
          </div>
        </template>

        <section v-else class="chat-thread">
          <article
            v-for="message in chatMessages"
            :key="message.id"
            class="message-row"
            :class="message.role"
          >
            <template v-if="message.role === 'assistant'">
              <div class="assistant-message">
                <div class="assistant-primary">
                  <BaseAvatar initials="K" size="30" />
                  <ChatBubble :body="message.body" :role="message.role" />
                </div>
                <div class="assistant-actions-row">
                  <ActionLinks
                    :actions="actionsForAssistantMessage(message)"
                    @action-click="handleActionClick($event, message)"
                  />
                </div>
              </div>
            </template>

            <template v-else>
              <ChatBubble :body="message.body" :role="message.role" />
              <BaseAvatar :initials="initials" size="30" />
            </template>
          </article>
          <article v-if="isSending" class="message-row assistant">
            <div class="assistant-message">
              <div class="assistant-primary">
                <BaseAvatar initials="K" size="30" />
                <div class="assistant-waiting" role="status">
                  <BaseSpinner size="sm" />
                  <span>KRISHNA AI is reflecting…</span>
                </div>
              </div>
            </div>
          </article>
        </section>
      </div>
    </section>
    <ChatInputBar
      :model-value="chatInput"
      :sidebar-collapsed="sidebarCollapsed"
      :disabled="isSending"
      placeholder="Ask about karma, detachment, or specific verses..."
      @update:model-value="$emit('update:chatInput', $event)"
      @submit="$emit('submitChat', $event)"
    />
  </main>
</template>

<script setup>
/**
 * Welcome vs thread UI; emits regenerate for latest assistant message only; scrolls on new messages.
 */
import { computed, nextTick, ref, watch } from 'vue'
import TopHeader from '@/components/header/TopHeader.vue'
import HeroSection from '@/components/chat/HeroSection.vue'
import ChatIntroCard from '@/components/chat/ChatIntroCard.vue'
import SuggestionCard from '@/components/cards/SuggestionCard.vue'
import ChatInputBar from '@/components/chat/ChatInputBar.vue'
import ChatBubble from '@/components/chat/ChatBubble.vue'
import BaseAvatar from '@/components/ui/BaseAvatar.vue'
import ActionLinks from '@/components/chat/ActionLinks.vue'
import BaseSpinner from '@/components/ui/BaseSpinner.vue'
import { authUser } from '@/auth/authState.js'

const props = defineProps({
  suggestions: {
    type: Array,
    required: true,
  },
  chatMessage: {
    type: Object,
    required: true,
  },
  chatMessages: {
    type: Array,
    required: true,
  },
  chatInput: {
    type: String,
    default: '',
  },
  sidebarCollapsed: {
    type: Boolean,
    default: true,
  },
  isSending: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:chatInput', 'submitChat', 'regenerate'])

const contentScrollRef = ref(null)
const messageActions = [
  { id: 'copy', label: 'Copy', icon: 'copy' },
  { id: 'regenerate', label: 'Regenerate', icon: 'refresh' },
]

const showWelcomeState = computed(() => props.chatMessages.length === 0)
const lastAssistantMessageId = computed(() => {
  for (let i = props.chatMessages.length - 1; i >= 0; i -= 1) {
    if (props.chatMessages[i].role === 'assistant') return props.chatMessages[i].id
  }
  return ''
})
const initials = computed(() => {
  const u = authUser.value
  if (!u) return 'U'
  const name = u.displayName?.trim()
  if (name) {
    const parts = name.split(/\s+/).filter(Boolean)
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
    return name.slice(0, 2).toUpperCase()
  }
  const email = u.email || ''
  if (email.length >= 2) return email.slice(0, 2).toUpperCase()
  return 'U'
})

function actionsForAssistantMessage(message) {
  const isLatest =
    message.role === 'assistant' && message.id === lastAssistantMessageId.value
  if (isLatest && !props.isSending) {
    return messageActions
  }
  return messageActions.filter((a) => a.id !== 'regenerate')
}

async function handleActionClick(actionId, message) {
  if (actionId === 'copy') {
    try {
      await navigator.clipboard.writeText(message.body)
    } catch {
      // Clipboard APIs may be blocked in some environments.
    }
    return
  }
  if (actionId === 'regenerate') {
    emit('regenerate', message)
  }
}

watch(
  () => [props.chatMessages.length, props.isSending],
  async () => {
    await nextTick()
    if (!contentScrollRef.value) return
    contentScrollRef.value.scrollTop = contentScrollRef.value.scrollHeight
  },
)
</script>

<style scoped lang="scss">
.main-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  height: 100vh;
  overflow: hidden;
  padding-bottom: 112px;
}

.content-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.content-inner {
  max-width: 980px;
  margin: 0 auto;
  padding: var(--space-5) var(--space-7) var(--space-8);
}

.chat-thread {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  max-width: 860px;
  margin: 0 auto;
  padding-top: var(--space-3);
}

.message-row {
  display: flex;
  align-items: flex-end;
  gap: var(--space-2);
}

.assistant-message {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.assistant-primary {
  display: flex;
  align-items: flex-end;
  gap: var(--space-2);
}

.assistant-actions-row {
  display: flex;
  align-items: center;
  padding-left: calc(30px + var(--space-2));
}

.message-row.user {
  justify-content: flex-end;
}

.message-row.assistant {
  justify-content: flex-start;
}

.assistant-waiting {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  background: #f1f5fc;
  color: var(--color-text-muted);
  font-size: 0.88rem;
}

.suggestion-grid {
  margin-top: var(--space-6);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

@media (max-width: 960px) {
  .content-inner {
    padding: var(--space-4);
  }

  .suggestion-grid {
    grid-template-columns: 1fr;
  }
}
</style>
