import Toast from './toast.vue'
import { h, proxyRefs, render } from 'vue'
import { _useADSCurrentApp, appConfig } from '../../config.js'

const initArea = () => {
  const area = document.querySelector('.ap-toast-area')
  if (area) return area
  const areaContainer = document.createElement('div')
  areaContainer.classList.add('ap-toast-area-container')
  const _div = document.createElement('div')
  _div.classList.add('ap-toast-area')
  areaContainer.appendChild(_div)
  document.body.appendChild(areaContainer)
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

// Toast root element → container used with render()
// Only the root element is moved into the toast area, so the original container is needed to unmount it.
const ToastContainers = new WeakMap()

const removeToastElement = (el) => {
  if (!el || el.classList.contains('closing')) return
  // el.setAttribute('style', 'opacity: 0; visibility: hidden')
  el.classList.add('closing')
  const timer = setTimeout(() => {
    const container = ToastContainers.get(el)
    if (container) {
      // render(null, container) runs beforeUnmount hooks and also removes the root element attached to the toast area.
      ToastContainers.delete(el)
      render(null, container)
    }
    el.remove()
    clearTimeout(timer)
  }, 500)
}

const destroyToast = (id) => {
  removeToastElement(document.querySelector(`#ap-toast-${id}`))
}

const destroyAllToasts = () => {
  const area = document.querySelector('.ap-toast-area')
  if (!area) return
  Array.from(area.children).forEach(removeToastElement)
}

const createToast = async (options, vue) => {
  let instance
  const childTree = h(Toast, options)
  childTree.appContext = vue._context
  const div = document.createElement('div')
  render(childTree, div)
  ToastContainers.set(childTree.el, div)
  instance = proxyRefs(childTree.component.exposed)
  insertToArea(initArea(), childTree.el, childTree.component.uid)
  instance.close = () => destroyToast(childTree.component.uid)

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
    const content = assignOptions(options, {})
    if (content.duration === undefined) {
      content.duration = appConfig(vue).defaults.toast.duration
    }
    return createToast(content, vue)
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
    destroyAllToasts()
  },
})

export default {
  install: vue => {
    vue.config.globalProperties.$toast = hooks(vue)
  },
}

export const useToast = () => hooks(_useADSCurrentApp())
