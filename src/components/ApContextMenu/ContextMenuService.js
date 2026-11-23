import { h, render } from "vue"
import ContextMenu from './context-menu.vue'

const directiveHooks = {
  beforeMount: 'beforeMount',
  updated: 'updated',
  unmounted: 'unmounted'
}

const BoundContextMenus = new Map()

function mouseX(event) {
  if (event.pageX) return event.pageX;
  if (event.clientX) return event.clientX + (document.documentElement.scrollLeft || document.body.scrollLeft)
  else return null
}

function mouseY(event) {
  if (event.pageY) return event.pageY
  if (event.clientY) return event.clientY + (document.documentElement.scrollTop || document.body.scrollTop)
  else return null
}

function createListener(targetEl, vue) {
  return async (event) => {
    event.preventDefault()
    event.stopPropagation()

    const openedMenus = document.querySelectorAll(".context-menu")
    for(let menu of openedMenus) {
      menu.setAttribute('style', 'opacity: 0; visibility: hidden')
    }

    // 리스너 생성 시점의 값이 아니라, updated 훅에서 갱신된 최신 값을 사용한다.
    const binding = BoundContextMenus.get(targetEl)
    if (!binding) return

    const content = {
      menus: binding.value,
      mouseX: mouseX(event),
      mouseY: mouseY(event)
    }

    let el = document.createElement('div')
    let instance = h(ContextMenu, Object.assign(content, { el }))
    instance.appContext = vue._context
    ;render(instance, el)
    window.document.body.appendChild(el)
  }
}

function bind(vue) {
  return (el, { value }) => {
    const listener = createListener(el, vue)
    BoundContextMenus.set(el, { listener, value })
    el.addEventListener("contextmenu", listener)
  }
}

function unbind(vue) {
  return (el) => {
    const binding = BoundContextMenus.get(el)
    if (binding) el.removeEventListener("contextmenu", binding.listener)
    BoundContextMenus.delete(el)
  }
}

function update(vue) {
  return (el, { value, oldValue }) => {
    if (value === oldValue) return

    const binding = BoundContextMenus.get(el)
    if (binding) binding.value = value
  }
}

const directive = vue => {
  return {
    [directiveHooks.beforeMount]: bind(vue),
    [directiveHooks.updated]: update(vue),
    [directiveHooks.unmounted]: unbind(vue),
  }
}

export default {
  install(vue) {
    vue.directive('ap-context-menu', directive(vue))
  }
}