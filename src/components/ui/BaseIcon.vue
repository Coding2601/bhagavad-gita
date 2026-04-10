<!-- Inline SVG sprite by name (sidebar, chat, forms). -->
<template>
  <svg
    class="base-icon"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    :style="{ width: `${size}px`, height: `${size}px` }"
  >
    <path :d="iconPath" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  size: {
    type: [String, Number],
    default: 18,
  },
})

const icons = {
  dashboard: 'M3 13h8V3H3v10Zm10 8h8V11h-8v10ZM3 21h8v-6H3v6Zm10-8h8V3h-8v10Z',
  'book-open': 'M3 5a2 2 0 0 1 2-2h6v17H5a2 2 0 0 0-2 2V5Zm18 0a2 2 0 0 0-2-2h-6v17h6a2 2 0 0 1 2 2V5Z',
  dice: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm3 5h.01M14 16h.01M10 16h.01M14 8h.01',
  bookmark: 'M7 3h10a2 2 0 0 1 2 2v16l-7-4-7 4V5a2 2 0 0 1 2-2Z',
  heart: 'M12 20s-7-4.5-9-8.5C1.5 8.6 3.5 5 7 5c2 0 3.2 1 5 3 1.8-2 3-3 5-3 3.5 0 5.5 3.6 4 6.5-2 4-9 8.5-9 8.5Z',
  'file-text': 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm-1 1v6h6M8 13h8M8 17h8',
  headphones: 'M4 13a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-1v-7h1M4 13v5a2 2 0 0 0 2 2h1v-7H6',
  'message-square': 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm10 17-4.3-4.3',
  bell: 'M15 17h5l-1.4-1.4A2 2 0 0 1 18 14.2V11a6 6 0 0 0-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0a3 3 0 1 1-6 0m6 0H9',
  sparkles: 'M12 3l1.2 3.1L16.5 7l-3.3.9L12 11l-1.2-3.1L7.5 7l3.3-.9L12 3Zm6 8 0.8 2.2L21 14l-2.2.8L18 17l-.8-2.2L15 14l2.2-.8L18 11ZM6 13l1 2.4L9.5 16 7 16.9 6 19.3 5 16.9 2.5 16 5 15.4 6 13Z',
  copy: 'M9 9h10v12H9zM5 3h10v4M5 3v12h4',
  refresh: 'M20 11a8 8 0 1 0 2 5h-2m0 0v5m0-5h-5',
  mic: 'M12 4a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3Zm-5 7a5 5 0 0 0 10 0m-5 5v4m-3 0h6',
  send: 'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z',
  'chevron-left': 'M15 18l-6-6 6-6',
  'chevron-right': 'M9 18l6-6-6-6',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
}

const iconPath = computed(() => icons[props.name] || icons.dashboard)
</script>

<style scoped lang="scss">
.base-icon {
  display: block;
  flex-shrink: 0;
}
</style>
