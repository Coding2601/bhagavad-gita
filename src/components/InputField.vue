<!-- Auth-style labeled input with optional leading icon and error text. -->
<template>
  <div class="input-field" :class="{ 'input-field--invalid': hasError }">
    <label class="input-field__label" :for="inputId">
      {{ label }}
      <span v-if="requiredMark" class="input-field__required" aria-hidden="true">*</span>
    </label>
    <div
      class="input-field__control"
      :class="{
        'input-field__control--icon': hasLeadingIcon,
        'input-field__control--invalid': hasError,
      }"
    >
      <span v-if="hasLeadingIcon" class="input-field__icon" aria-hidden="true">
        <!-- email -->
        <svg
          v-if="leadingIcon === 'email'"
          class="input-field__icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 6.5h16v11H4v-11Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            d="M4 7l8 6 8-6"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <!-- lock -->
        <svg
          v-else-if="leadingIcon === 'lock'"
          class="input-field__icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="5"
            y="10"
            width="14"
            height="11"
            rx="2"
            stroke="currentColor"
            stroke-width="1.5"
          />
          <path
            d="M8 10V7a4 4 0 0 1 8 0v3"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
        </svg>
        <!-- shield + lock -->
        <svg
          v-else-if="leadingIcon === 'shield'"
          class="input-field__icon-svg"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
            stroke="currentColor"
            stroke-width="1.5"
            fill="none"
            stroke-linejoin="round"
          />
          <path
            d="m9 12 2 2 4-4"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <input
        :id="inputId"
        ref="inputRef"
        class="input-field__input"
        :class="{ 'input-field__input--invalid': hasError, 'input-field__input--padded-icon': hasLeadingIcon }"
        :type="type"
        :name="name"
        :value="modelValue"
        :placeholder="placeholder"
        :autocomplete="autocomplete"
        :disabled="disabled"
        :required="required"
        :aria-invalid="hasError ? 'true' : 'false'"
        :aria-describedby="describedBy"
        @input="$emit('update:modelValue', $event.target.value)"
        @blur="$emit('blur', $event)"
      />
    </div>
    <p
      v-if="hasError"
      :id="errorId"
      class="input-field__error"
      role="alert"
    >
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup>
import { computed, ref, useId } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: 'text',
  },
  name: {
    type: String,
    default: '',
  },
  id: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  autocomplete: {
    type: String,
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  requiredMark: {
    type: Boolean,
    default: true,
  },
  errorMessage: {
    type: String,
    default: '',
  },
  /** Leading icon inside the field: email | lock | shield */
  leadingIcon: {
    type: String,
    default: '',
    validator: (v) => !v || ['email', 'lock', 'shield'].includes(v),
  },
})

defineEmits(['update:modelValue', 'blur'])

const inputRef = ref(null)
const uid = useId()
const inputId = computed(() => props.id || `field-${uid}`)
const errorId = computed(() => `${inputId.value}-error`)

const hasError = computed(() => Boolean(props.errorMessage))
const hasLeadingIcon = computed(() => Boolean(props.leadingIcon))

const describedBy = computed(() => (hasError.value ? errorId.value : undefined))

defineExpose({
  focus: () => inputRef.value?.focus(),
})
</script>

<style scoped lang="scss">
.input-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 100%;
}

.input-field__label {
  font-size: var(--auth-label-size);
  font-weight: var(--auth-label-weight);
  color: var(--auth-label-color, var(--color-text));
  line-height: 1.3;
}

.input-field__required {
  color: var(--auth-error-color);
  margin-left: 2px;
}

.input-field__control {
  display: flex;
  align-items: center;
  border: var(--auth-input-border);
  border-radius: var(--auth-input-radius);
  background: var(--color-card);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input-field__control:hover:not(:has(input:disabled)) {
  border-color: #c8c8c8;
}

.input-field__control:focus-within {
  outline: none;
  border: var(--auth-input-border-focus);
  box-shadow: 0 0 0 3px var(--auth-focus-ring);
}

.input-field__control--invalid,
.input-field__control--invalid:focus-within {
  border-color: var(--auth-error-color);
  box-shadow: 0 0 0 3px rgba(180, 35, 24, 0.12);
}

.input-field__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding-left: var(--auth-input-padding-x);
  color: var(--auth-input-icon-color, var(--color-text-muted));
}

.input-field__icon-svg {
  width: 20px;
  height: 20px;
}

.input-field__input {
  flex: 1;
  min-width: 0;
  height: var(--auth-input-height);
  padding: 0 var(--auth-input-padding-x) 0 var(--auth-input-padding-x);
  border: none;
  border-radius: var(--auth-input-radius);
  background: transparent;
  color: var(--color-text);
  transition: color 0.15s ease;
}

.input-field__input--padded-icon {
  padding-left: 10px;
}

.input-field__input:focus {
  outline: none;
}

.input-field__input::placeholder {
  color: var(--color-text-muted);
  opacity: 0.8;
}

.input-field__input:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

.input-field__error {
  margin: 0;
  font-size: var(--auth-error-size);
  color: var(--auth-error-color);
  line-height: 1.35;
}
</style>
