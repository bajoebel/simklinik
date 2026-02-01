<template>
  <div
    v-if="!window.minimized"
    class="app-window"
    :style="style"
    @mousedown="focus"
  >
    <!-- TITLE BAR -->
    <div class="title-bar" @mousedown.stop="startDrag">
      <span>{{ window.title }}</span>

        <div class="actions">
            <v-btn
                :icon="window.maximized ? 'mdi-window-restore' : 'mdi-window-maximize'"
                size="small"
                variant="text"
                @click.stop="$emit('maximize')"
            />
            <v-btn icon="mdi-window-minimize" size="small" variant="text" @click.stop="$emit('minimize')" />
            <v-btn icon="mdi-close" size="small" variant="text" @click.stop="$emit('close')" />
        </div>
    </div>

    <!-- CONTENT -->
    <div class="content">
      <component :is="window.component"  v-bind="window.props" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ window: any }>()
const emit = defineEmits(['close','focus','minimize'])

let startX = 0, startY = 0

function startDrag(e: MouseEvent) {
  startX = e.clientX - props.window.x
  startY = e.clientY - props.window.y

  const move = (ev: MouseEvent) => {
    props.window.x = ev.clientX - startX
    props.window.y = ev.clientY - startY
  }

  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', () => {
    document.removeEventListener('mousemove', move)
  }, { once: true })
}

function focus() {
  emit('focus')
}

// const style = computed(() => ({
//   left: props.window.x + 'px',
//   top: props.window.y + 'px',
//   zIndex: props.window.z,
// }))
const style = computed(() => ({
  left: window.x + 'px',
  top: window.y + 'px',
  width: window.width + 'px',
  height: window.height + 'px',
  zIndex: window.z,
}))
</script>

<style scoped>
.app-window {
  position: absolute;
  min-width: 100%;
  height: 100vh;
  background: rgba(255,255,255,0.92);
  border-radius: 12px;
  box-shadow: 0 20px 50px rgba(0,0,0,.3);
  overflow: hidden;
  top: 0;
  left: 0;
  z-index: 4;
}

.title-bar {
  height: 42px;
  background: linear-gradient(90deg,#00c6ff,#0072ff);
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  cursor: move;
}

.content {
  height: calc(100% - 42px);
  padding: 0px 15px 0px 0px;
  overflow: auto;
}
</style>
