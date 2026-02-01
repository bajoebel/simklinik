<template>
  <div>
  <AppWindow
    v-for="w in store.windows"
    :key="w.id"
    :window="w"
    @close="store.closeWindow(w.id)"
    @focus="store.focusWindow(w.id)"
    @minimize="store.minimizeWindow(w.id)"
    @maximize="store.toggleMaximize(w.id)"
  />
  </div>
</template>

<script setup lang="ts">
import { useDesktopStore } from '@/stores/desktop'
import AppWindow from './AppWindow.vue'
const store = useDesktopStore()
console.log(store)
</script>

<style scoped>
.window {
  position: fixed;
  top: 100px;
  left: 120px;
  width: 600px;
  height: 400px;
  background: rgba(255,255,255,0.95);
  border-radius: 14px;
  z-index: 4;
}

.window-header {
  height: 44px;
  background: #1976d2;
  color: white;
  padding: 0 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.desktop-root{
  transform: none;
  position: fixed;
  inset: 0;
}
</style>
