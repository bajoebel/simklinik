<template>
  <div class="taskbar">
    <!-- Start Button -->
    <div class="start-btn" @click="toggleStart">
      <v-icon color="white" size="40">
        mdi-home
      </v-icon>
    </div>
    <StartMenu v-model="showStart" />
    <!-- Running Apps -->
    <div class="task-list">
      <div
        v-for="win in store.windows"
        :key="win.id"
        class="task-item"
        @click="toggleWindow(win.id)"
      >
        <v-icon size="18">mdi-application</v-icon>
        Start
        <span>{{ win.title }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useDesktopStore } from '@/stores/desktop'
import StartMenu from './StartMenu.vue'
import { ref } from 'vue'
const store = useDesktopStore()

function toggleWindow(id: number) {
  const win = store.windows.find(w => w.id === id)
  if (win) win.minimized = !win.minimized
}
const showStart = ref(false)

function toggleStart() {
  showStart.value = !showStart.value
}
</script>

<style scoped>
.taskbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 56px;
  display: flex;
  align-items: center;
  background: rgba(15,40,70,0.9);
  backdrop-filter: blur(10px);
  z-index: 5;
}

.start-btn {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
/* .start-btn {
  background: red !important;
} */
.task-list {
  display: flex;
  gap: 6px;
  padding-left: 8px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: rgba(255,255,255,0.15);
  border-radius: 8px;
  color: white;
  cursor: pointer;
  font-size: 13px;
}

.task-item:hover {
  background: rgba(255,255,255,0.25);
}

.taskbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 56px;
  background: rgba(20,20,20,0.85);
  display: flex;
  align-items: center;
  padding-left: 12px;
  z-index: 9998;
}

.start-btn {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.start-btn:hover {
  background: rgba(255,255,255,0.15);
  border-radius: 6px;
}
</style>
