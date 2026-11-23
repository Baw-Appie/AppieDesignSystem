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
      // el.remove()만 하면 컴포넌트가 언마운트되지 않아 beforeUnmount 훅
      // (내부 ApSelect의 v-click-outside 리스너 해제 등)이 실행되지 않는다.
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
