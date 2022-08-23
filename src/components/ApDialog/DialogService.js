import Dialog from './dialog.vue'
import { isVue3, h } from 'vue-demi'
import { getRender } from '../../vue-demi-render'

const hooks = vue => ({
    form(content) {
        return new Promise(async (resolve, reject) => {
            if(typeof content == "string") content = { message: content, canCancel: false }
            if(isVue3) {
                let el = document.createElement('div')
                let instance = h(Dialog, Object.assign(content, { el }))
                instance.appContext = vue._context
                instance.$on("formData", formData => resolve(formData))
                ;(await getRender())(instance, el)
                window.document.body.appendChild(el)
            } else {
                const DialogComponent = vue.extend(Dialog)
                let instance = new DialogComponent({
                    el: document.createElement('div'),
                    propsData: content
                })
                instance.$on("formData", formData => resolve(formData))
                window.document.body.appendChild(instance.$el)
            }
        })
    },
    alert(content) {
        this.form(content)
    }
})

export default {
  install: vue => {
    if(isVue3) vue.config.globalProperties.$dialog = hooks(vue)
    else vue.prototype.$dialog = hooks(vue)
  },
}