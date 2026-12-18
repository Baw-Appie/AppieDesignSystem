import { h, render } from "vue"
import ContextMenu from './context-menu.vue'

const directiveHooks = {
  beforeMount: 'beforeMount',
  updated: 'updated',
  unmounted: 'unmounted'
}

const BoundContextMenus = new Map()

// Container elements of the context menus that are currently open
const OpenedContextMenus = new Set()

// Unmounting with render(null, el) is required for beforeUnmount hooks (e.g. removing v-click-outside document listeners) to run.
function destroyContextMenu(el) {
  if (!OpenedContextMenus.has(el)) return
  OpenedContextMenus.delete(el)
  render(null, el)
  el.remove()
}

function destroyAllContextMenus() {
  Array.from(OpenedContextMenus).forEach(destroyContextMenu)
}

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

    // A right-click does not fire a click event, so the existing menu's click-outside does not trigger;
    // unmount any existing menus manually before opening a new one.
    destroyAllContextMenus()

    // Use the latest value refreshed by the updated hook, not the value captured when the listener was created.
    const binding = BoundContextMenus.get(targetEl)
    if (!binding) return

    const content = {
      menus: binding.value,
      mouseX: mouseX(event),
      mouseY: mouseY(event)
    }

    const el = document.createElement('div')
    const instance = h(ContextMenu, Object.assign(content, {
      onClose: () => destroyContextMenu(el),
    }))
    instance.appContext = vue._context
    OpenedContextMenus.add(el)
    render(instance, el)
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