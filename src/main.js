import { isVue3, install, Vue, createApp } from 'vue-demi'
import App from './App.vue'
import "./main.css";
import { Plugin as ADS } from './main.module.js'

if(isVue3) {
	console.log("Application running with Vue 3")
	const app = createApp(App)
	app.config.productionTip = false

	app.use(ADS)
	app.mount('#app')
} else {
	console.log("Application running with Vue 2")
	install()

	Vue.use(ADS)
	Vue.config.productionTip = false

	new Vue({
	  render: h => h(App),
	}).$mount('#app')
}