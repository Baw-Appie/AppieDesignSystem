import { _useADSCurrentApp } from '../../main.module.js'
import Dialog from './dialog.vue'
import { h, render } from 'vue'

const hooks = vue => ({
  form(content) {
    return new Promise(async (resolve, reject) => {
      if(typeof content == "string") content = { message: content, canCancel: false }
      content.formDataBus = formData => resolve(formData)
      let el = document.createElement('div')
      let instance = h(Dialog, Object.assign(content, { el }))
      instance.appContext = vue._context
      render(instance, el)
      window.document.body.appendChild(el)
    })
  },
  alert(content) {
    this.form(content)
  }
})

export default {
  install: vue => {
    vue.config.globalProperties.$dialog = hooks(vue)
  },
}

export const useDialog = () => hooks(_useADSCurrentApp())