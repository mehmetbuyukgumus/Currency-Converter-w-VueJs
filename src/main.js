import { createApp } from 'vue'
import App from './App.vue'
import './assets/mainStyle.css'
import LabelCurrency from './components/LabelCurrency.vue'

const app = createApp(App)
app.component('LabelCurrency', LabelCurrency)
app.mount('#app')
