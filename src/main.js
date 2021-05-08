import Vue from 'vue'
import App from './App.vue'
import "./main.css";
import { Plugin as ADS } from './main.module.js'
Vue.use(ADS)

Vue.config.productionTip = false

new Vue({
  render: h => h(App),
}).$mount('#app')
