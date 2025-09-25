import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'myTheme',
    themes: {
      myTheme: {
        dark: false,
        colors: {
          primary: '#2E88E5',   // plava
          secondary: '#E99E63', // roza
          background: '#5F5F5',
          surface: '#FFFFFF',
        },
      },
    },
  },
})


const app = createApp(App)

app.use(router)
app.use(vuetify)

app.mount('#app')
