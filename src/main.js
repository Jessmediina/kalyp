import { createApp } from 'vue'
import './css/style.css'
import 'primeicons/primeicons.css'
import App from './App.vue'
import reveal from './directives/reveal'
import { useTheme } from './composables/useTheme'

const { initTheme } = useTheme()
initTheme()

const app = createApp(App)

app.directive('reveal', reveal)

app.mount('#app')
