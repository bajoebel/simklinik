import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { md3 } from 'vuetify/blueprints'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  blueprint: md3,
  theme:{
    defaultTheme:'clinic',
    themes:{
      clinic:{
        dark:false,
        colors:{
          primary:'#00bcd4',
          secondary:'#2196f3',
          background:'#e0f7fa',
          surface:'#ffffff'
        }
      }
    }
  }
})
