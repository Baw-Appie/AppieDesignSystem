import { _useADSCurrentApp } from '../../config.js'
import Dialog from './dialog.vue'
import { h, render } from 'vue'

const hooks = vue => ({
  form(content) {
    return new Promise(resolve => {
      const options = typeof content === 'string'
        ? { message: content, canCancel: false }
        : { ...content }
      const el = document.createElement('div')
      // Calling only el.remove() does not unmount the component, so beforeUnmount hooks
      // (e.g. removing the inner ApSelect's v-click-outside listener) would not run.
      const destroy = () => {
        render(null, el)
        el.remove()
      }
      const instance = h(Dialog, {
        ...options,
        formDataBus: formData => resolve(formData),
        onClosed: destroy,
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
