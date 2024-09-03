import App from './App.vue'
import "./main.css";
import { Plugin as ADS } from './main.module.js'
import { createApp } from 'vue'

const app = createApp(App)
// app.config.productionTip = false

app.use(ADS)
app.mount('#app')