import { _useADSCurrentApp } from '../../main.module.js'
import Dialog from './dialog.vue'
import { h, render } from 'vue'

const hooks = vue => ({
  form(content) {
    return new Promise(resolve => {
      const options = typeof content === 'string'
        ? { message: content, canCancel: false }
        : { ...content }
      const el = document.createElement('div')
      const instance = h(Dialog, {
        ...options,
        formDataBus: formData => resolve(formData),
        el,
      })
      instance.appContext = vue._context
      render(instance, el)
      window.document.body.appendChild(el)
    })
  },
  alert(content) {
    return this.form(content)
  }
})

export default {
  install: vue => {
    vue.config.globalProperties.$dialog = hooks(vue)
  },
}

export const useDialog = () => hooks(_useADSCurrentApp())
