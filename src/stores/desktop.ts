import { defineStore } from 'pinia'

export interface AppWindow {
  id: number
  title: string
  component: string
  props?: any
  x: number
  y: number
  width: number
  height: number
  z: number
  minimized: boolean
  maximized: boolean
  restore?: {
    x: number
    y: number
    width: number
    height: number
  }
}

let zIndex = 100
let z = 100
export const useDesktopStore = defineStore('window', {
  state: () => ({
    windows: [] as AppWindow[],
    activeId: null as number | null,
  }),

  actions: {
    openWindow(title: string, component: string) {
      this.windows.push({
        id: Date.now(),
        title,
        component,
        x: 120,
        y: 120,
        width: 800,
        height: 520,
        z: ++zIndex,
        minimized: false,
        maximized: false,
      })
    },

    closeWindow(id: number) {
      this.windows = this.windows.filter(w => w.id !== id)
    },

    focusWindow(id:number) {
      
      const w = this.windows.find(w => w.id === id)
      if (!w) return
      w.z = ++z
    },
    // focusWindow(id: number) {
    //   const w = this.windows.find(w => w.id === id)
    //   if (!w) return
    //   w.z = ++zIndex
    //   this.activeId = id
    // },

    minimizeWindow(id: number) {
      const w = this.windows.find(w => w.id === id)
      if (w) w.minimized = true
    },

    toggleMaximize(id: number) {
      const w = this.windows.find(w => w.id === id)
      console.log(w.width, w.height)
      if (!w) return

      if (!w.maximized) {
        w.restore = {
          x: w.x,
          y: w.y,
          width: w.width,
          height: w.height,
        }

        w.x = 0
        w.y = 0
        // w.width = window.innerWidth
        // w.height = window.innerHeight - 56 // tinggi taskbar
        w.height = document.documentElement.clientHeight - 56
        w.width = document.documentElement.clientWidth
        // alert(w.width + 'x' + w.height)
        w.maximized = true
        console.log(w.width, w.height)
      } else {
        Object.assign(w, w.restore)
        w.maximized = false
      }
    }

    // toggleMaximize(id: number) {
    //   const w = this.windows.find(w => w.id === id)
    //   console.log(w.width, w.height)
    //   if (!w) return

    //   if (!w.maximized) {
    //     w.restore = { ...w }

    //     w.x = 0
    //     w.y = 0
    //     w.width = document.documentElement.clientWidth
    //     w.height = document.documentElement.clientHeight - 56
    //     w.maximized = true
    //   } else {
    //     Object.assign(w, w.restore)
    //     w.maximized = false
    //   }
    // }

  }
})
