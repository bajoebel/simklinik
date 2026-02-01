<template>
  <div class="desktop-root">
  <DesktopBackground />

  <DesktopIcons />

  <WindowManager />

  <Taskbar />
  </div>
</template>

<script setup lang="ts">
import DesktopBackground from '@/components/desktop/DesktopBackground.vue'
import DesktopIcons from '@/components/desktop/DesktopIcons.vue'
import Taskbar from '@/components/desktop/Taskbar.vue'
import WindowManager from '@/components/desktop/WindowManager.vue'
</script>
<style>
.desktop-root {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  z-index: 1;
}

</style>