import Toast from './toast.vue'
import { isVue3, Vue2, h } from 'vue-demi'

const ToastComponent = isVue3 ? null : Vue2.extend(Toast)

const initArea = () => {
  const area = document.querySelector('.ap-toast-area')
  if (area) return area
  const _div = document.createElement('div')
  _div.classList.add('ap-toast-area')
  document.body.appendChild(_div)
  return _div
}

const insertToArea = (area, el, id) => {
  el.setAttribute('id', `ap-toast-${id}`)
  area.appendChild(el)

  const timer = setTimeout(() => {
    el.classList.add('visible')
    clearTimeout(timer)
  }, 20)
}

const destroyToast = (id, all) => {
  const el = all ? initArea() : document.querySelector(`#ap-toast-${id}`)
  if (!el) return
  el.setAttribute('style', 'opacity: 0; visibility: hidden')
  const timer = setTimeout(() => {
    el.parentElement.removeChild(el)
    clearTimeout(timer)
  }, 500)
}

const createToast = async (options, vue) => {
  let instance
  if(isVue3) {
    const {render} = await import("vue-demi")
    const childTree = h(Object.assign(Toast, {
      mounted() {
        this.init(options)
      },
    }))
    childTree.appContext = vue._context
    const div = document.createElement('div')
    render(childTree, div)
    instance = childTree.component.proxy
    insertToArea(initArea(), childTree.el, childTree.component.uid)
    instance.close = () => destroyToast(childTree.component.uid)
  } else {
    instance = new ToastComponent({
      mounted() {
        this.init(options)
      },
    })
    instance.vm = instance.$mount()
    instance.close = () => destroyToast(instance._uid)
    insertToArea(initArea(), instance.vm.$el, instance._uid)
  }

  // auto remove element
  if (options.duration || options.duration === undefined) {
    const t = Number.isNaN(+options.duration) ? 4500 : options.duration
    const timer = setTimeout(() => {
      instance.close()
      clearTimeout(timer)
    }, t)
  }
  return instance
}

const assignOptions = (options, obj) => {
  const source = typeof options !== 'object' ? { text: options } : options
  return Object.assign({}, source, obj)
}

const hooks = (vue) => ({
  show(options) {
    return createToast(options, vue)
  },

  success(options) {
    return this.show(assignOptions(options, { type: 'success' }))
  },

  warning(options) {
    return this.show(assignOptions(options, { type: 'warning' }))
  },

  danger(options) {
    return this.show(assignOptions(options, { type: 'danger' }))
  },

  closeAll() {
    destroyToast(0, true)
  },
})

export default {
  install: vue => {
    if(isVue3) vue.config.globalProperties.$toast = hooks(vue)
    else vue.prototype.$toast = hooks(vue)
  },
}