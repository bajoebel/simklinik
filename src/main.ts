import './assets/main.css'
import '@mdi/font/css/materialdesignicons.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// import vuetify from './plugins/vuetify'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { createPinia } from 'pinia'
import BillingModule from '@/modules/billing/BillingView.vue'
import QueueModule from '@/modules/QueueModule.vue'

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi'
  }
})
// Icons
import '@mdi/font/css/materialdesignicons.css'
const app = createApp(App)
app.component('BillingModule', BillingModule)
app.component('QueueModule', QueueModule)
app.use(router)
app.use(vuetify)
app.use(createPinia())
app.mount('#app')

// createApp(App)
//   .use(vuetify)
//   .mount('#app')
