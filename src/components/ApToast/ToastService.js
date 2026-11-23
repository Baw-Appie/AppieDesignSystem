import { _useADSCurrentApp } from '../../main.module.js'
import Toast from './toast.vue'
import { h, proxyRefs, render } from 'vue'
import { appConfig } from '../../config.js'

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

// 토스트 루트 엘리먼트 → render()에 사용한 컨테이너
// 루트 엘리먼트만 토스트 영역으로 옮겨 붙이므로, 언마운트하려면 원래 컨테이너가 필요하다.
const ToastContainers = new WeakMap()

const removeToastElement = (el) => {
  if (!el || el.classList.contains('closing')) return
  // el.setAttribute('style', 'opacity: 0; visibility: hidden')
  el.classList.add('closing')
  const timer = setTimeout(() => {
    const container = ToastContainers.get(el)
    if (container) {
      // render(null, container)는 beforeUnmount 훅을 실행하고, 영역에 붙어 있는 루트 엘리먼트도 함께 제거한다.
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
