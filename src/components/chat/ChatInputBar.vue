<!-- Fixed bottom composer for Krishna AI; respects sidebar width. -->
<template>
  <div class="chat-input-wrap" :class="{ collapsed: sidebarCollapsed }">
    <div class="chat-input">
      <textarea
        :value="modelValue"
        :placeholder="placeholder"
        rows="1"
        :disabled="disabled"
        @input="$emit('update:modelValue', $event.target.value)"
        @keydown.enter="onKeyDown"
      />
      <div class="chat-actions">
        <!-- <IconButton icon="mic" variant="ghost" /> -->
        <IconButton icon="send" variant="primary" :disabled="disabled || !modelValue.trim()" @click="onSubmit" />
      </div>
    </div>
    <p class="chat-input__hint">
      Guided by the eternal wisdom of the Bhagavad Gita. Reflect on the responses with an open heart.
    </p>
  </div>
</template>

<script setup>
/** Enter-to-send (Shift+Enter newline); syncs with parent via v-model. */
import { computed } from 'vue'
import IconButton from '@/components/chat/IconButton.vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  sidebarCollapsed: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'submit'])

const canSubmit = computed(() => !props.disabled && props.modelValue.trim().length > 0)

function onSubmit() {
  if (!canSubmit.value) return
  emit('submit', props.modelValue)
}

function onKeyDown(event) {
  if (event.key !== 'Enter' || event.shiftKey) return
  event.preventDefault()
  onSubmit()
}
</script>

<style scoped lang="scss">
.chat-input-wrap {
  position: fixed;
  bottom: var(--space-2);
  left: calc(260px + var(--space-8));
  right: var(--space-8);
  z-index: 5;
  transition: left 0.25s ease;
}

.chat-input-wrap.collapsed {
  left: calc(84px + var(--space-7));
}

.chat-input {
  max-width: 820px;
  margin: 0 auto;
  border-radius: 24px;
  border: 1px solid #e2e8f4;
  background: linear-gradient(180deg, #ffffff 0%, #fafbfd 100%);
  box-shadow:
    0 4px 6px rgba(13, 39, 80, 0.04),
    0 12px 32px rgba(13, 39, 80, 0.08);
  padding: 12px 12px 12px 20px;
  display: flex;
  align-items: flex-end;
  gap: var(--space-3);
}

textarea {
  flex: 1;
  border: 0;
  outline: 0;
  min-width: 0;
  background: transparent;
  resize: none;
  min-height: 26px;
  max-height: 300px;
  font-family: var(--font-sans, 'Inter', 'Segoe UI', system-ui, sans-serif);
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: 0.01em;
  line-height: 1.5;
  color: var(--color-text, #081833);
  overflow-y: auto;
  padding: 6px 0 8px;
}

textarea::placeholder {
  color: #94a3b8;
  font-weight: 400;
}

.chat-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.chat-input__hint {
  text-align: center;
  font-family: var(--font-sans, 'Inter', 'Segoe UI', system-ui, sans-serif);
  font-size: 0.75rem;
  line-height: 1.5;
  margin: 12px auto 0;
  max-width: 36rem;
  padding: 0 var(--space-2);
  color: #7c8799;
  font-weight: 400;
  letter-spacing: 0.02em;
}

@media (max-width: 920px) {
  .chat-input-wrap {
    left: 96px;
    right: var(--space-4);
  }
}

@media (max-width: 760px) {
  .chat-input-wrap {
    left: var(--space-3);
    right: var(--space-3);
  }
}
</style>
