<template>
  <div class="desktop-grid">
    <div
      v-for="icon in icons"
      :key="icon.name"
      class="desktop-icon"
      @dblclick="open(icon)"
    >
      <div class="icon-box">
        <v-icon size="36">{{ icon.icon }}</v-icon>
      </div>
      <div class="icon-label">{{ icon.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDesktopStore } from '@/stores/desktop'

const store = useDesktopStore()

const icons = [
  { name: 'Antrian', icon: 'mdi-clipboard-text', component: 'QueueModule' },
  { name: 'Billing', icon: 'mdi-cash-register', component: 'BillingModule' }
]

function open(icon: any) {
  store.openWindow(icon.name, icon.component)
}
</script>

<style scoped>
.desktop-grid {
  position: fixed;
  top: 24px;
  left: 24px;
  display: grid;
  grid-template-columns: repeat(auto-fill, 90px);
  gap: 18px;
  z-index: 2;
}

.desktop-icon {
  width: 90px;
  cursor: default;
  user-select: none;
  text-align: center;
}

.icon-box {
  width: 64px;
  height: 64px;
  margin: 0 auto;
  border-radius: 12px;
  background: rgba(255,255,255,0.18);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all .2s ease;
}

.desktop-icon:hover .icon-box {
  background: rgba(255,255,255,0.3);
  /* transform: translateY(-2px); */
}

.icon-label {
  margin-top: 6px;
  font-size: 13px;
  color: white;
  text-shadow: 0 1px 2px rgba(0,0,0,.6);
}
</style>
