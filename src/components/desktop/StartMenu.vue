<template>
  <transition name="start-slide">
    <div v-if="modelValue" class="start-menu">
      <!-- HEADER USER -->
      <div class="start-header">
        <img class="avatar" src="@/assets/logo.png" />
        <div>
          <div class="name">Wanhar Azri S.Kom</div>
          <small>Admin Klinik</small>
        </div>
      </div>

      <div class="menu-grid">
        <div
          v-for="app in apps"
          :key="app.name"
          class="menu-app"
          @click="open(app)"
        >
          <v-icon size="36">{{ app.icon }}</v-icon>
          <span>{{ app.name }}</span>
        </div>
      </div>
      <hr>
      <div class="actions">
        <button class="btn switch-user">
          <i class="mdi mdi-account-switch"></i>
          Switch User
        </button>

        <button class="btn logout">
          <i class="mdi mdi-logout"></i>
          Logout
        </button>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { useDesktopStore } from '@/stores/desktop'
const win = useDesktopStore()
defineProps<{ modelValue: boolean }>()
const emit = defineEmits(['update:modelValue'])

const apps = [
  { name: 'Booking Antrian', icon: 'mdi-account-clock' },
  { name: 'Admisi', icon: 'mdi-hospital' },
  { name: 'Rekam Medis', icon: 'mdi-file-document' },
  { name: 'Farmasi', icon: 'mdi-pill' },
  { name: 'Billing', icon: 'mdi-cash',component: 'BillingModule', defaultTab: 'pembayaran' },
  { name: 'Loket Pembayaran', icon: 'mdi-cash-register' },
  { name: 'Laporan', icon: 'mdi-chart-bar' },
  { name: 'Dashboard', icon: 'mdi-view-dashboard' },
]

function open(app: any) {
  win.openWindow(app.name, app.component, { tab: app.defaultTab })
}
</script>

<style scoped>
.start-menu {
  position: fixed;
  bottom: 56px;
  left: 8px;
  width: 320px;
  height: 420px;

  background: rgba(30, 30, 30, 0.75);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);

  border-radius: 12px;
  color: white;
  z-index: 9999;
  box-shadow: 0 20px 50px rgba(0,0,0,.4);
  overflow: hidden;
}

.menu-header {
  padding: 14px;
  font-size: 16px;
  background: rgba(255,255,255,0.05);
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding: 16px;
}

.menu-app {
  text-align: center;
  cursor: pointer;
}

.menu-app span {
  display: block;
  margin-top: 6px;
  font-size: 12px;
}

.menu-app:hover {
  background: rgba(255,255,255,0.1);
  border-radius: 8px;
}

/* ANIMATION */
.start-slide-enter-active,
.start-slide-leave-active {
  transition: all .25s ease;
}

.start-slide-enter-from {
  transform: translateY(20px);
  opacity: 0;
}

.start-slide-leave-to {
  transform: translateY(20px);
  opacity: 0;
}
.taskbar {
  position: fixed;
  bottom: 0;
  z-index: 10000;
}

.start-menu {
  position: fixed;
  z-index: 9000;
}

.start-header {
  display: flex;
  gap: 12px;
  padding: 14px;
  border-bottom: 1px solid #ddd;
}

.avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
}

.menu {
  padding: 8px;
}

.item {
  width: 100%;
  padding: 10px;
  border: none;
  background: transparent;
  text-align: left;
  border-radius: 10px;
  cursor: pointer;
}

.item:hover {
  background: #e0f2fe;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
  padding: 0% 12px 12px 12px;
}

.btn {
  flex: 1;
  border: none;
  padding: 8px;
  border-radius: 10px;
  cursor: pointer;
  background: #e0f2fe;
}

.logout {
  background: #fee2e2;
  color: #b91c1c;
}
.switch-user {
  background: #dbeafe;
  color: #1e40af;
}

</style>
