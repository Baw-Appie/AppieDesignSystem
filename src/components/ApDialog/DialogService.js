import Dialog from './dialog.vue'
import { isVue3, Vue2, h } from 'vue-demi'

const DialogComponent = isVue3 ? null : Vue2.extend(Dialog)

const hooks = vue => ({
    async alert(content) {
        if(typeof content == "string") content = { message: content, canCancel: false }
        if(isVue3) {
            const {render} = await import("vue-demi")
            let el = document.createElement('div')
            let instance = h(Dialog, Object.assign(content, { el }))
            instance.appContext = vue._context
            render(instance, el)
            window.document.body.appendChild(el)
        } else {
            let instance = new DialogComponent({
                el: document.createElement('div'),
                propsData: content
            })
            instance.$mount()
            window.document.body.appendChild(instance.$el)
        }
    }
})

export default {
  install: vue => {
    if(isVue3) vue.config.globalProperties.$dialog = hooks(vue)
    else vue.prototype.$dialog = hooks(vue)
  },
}