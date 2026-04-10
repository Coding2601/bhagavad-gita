<!-- Sidebar footer: avatar, display name, logout (clears localStorage, full redirect). -->
<template>
  <div class="user-card" :class="{ collapsed }">
    <BaseAvatar :initials="initials" />
    <div v-if="!collapsed" class="user-copy">
      <strong>{{ displayName }}</strong>
      <button class="logout-button" type="button" @click="handleLogout">
        <BaseIcon name="logout" size="14" />
        <span>Logout</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import BaseAvatar from '@/components/ui/BaseAvatar.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { authUser } from '@/auth/authState.js'
import { logoutUser } from '@/utils/firebaseAuth.js'

defineProps({
  collapsed: {
    type: Boolean,
    default: true,
  },
})

const displayName = computed(() => {
  const u = authUser.value
  if (!u) return 'Guest'
  const name = u.displayName?.trim()
  if (name) return name
  const email = u.email || ''
  return email.split('@')[0] || 'User'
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

async function handleLogout() {
  await logoutUser()
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.clear()
    }
  } catch {
    /* ignore */
  }
  window.location.assign('/')
}
</script>

<style scoped lang="scss">
.user-card {
  margin-top: auto;
  border: 1px solid #ece7db;
  border-radius: var(--radius-md);
  padding: var(--space-3);
  background: #fffdf8;
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.user-card.collapsed {
  justify-content: center;
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  padding-inline: 0;
}

.user-copy {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  flex: 1;
  min-width: 0;
}

.user-copy strong {
  font-size: 14px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.logout-button {
  width: 100%;
  border: 1px solid #d92d20;
  color: #d92d20;
  background: #fff;
  border-radius: 10px;
  height: 34px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  transition: background 0.2s ease, color 0.2s ease;
}

.logout-button:hover {
  background: #d92d20;
  color: #fff;
}

@media (max-width: 920px) {
  .user-copy {
    display: none;
  }

  .user-card {
    justify-content: center;
  }
}
</style>
