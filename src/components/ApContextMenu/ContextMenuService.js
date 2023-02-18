import { isVue3, h } from 'vue-demi'
import { getRender } from '../../vue-demi-render'
import ContextMenu from './context-menu.vue'

const directiveHooks = {
  beforeMount: isVue3 ? 'beforeMount' : 'bind',
  updated: isVue3 ? 'updated' : 'update',
  unmounted: isVue3 ? 'unmounted' : 'unbind',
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

function createListener(value, vue) {
  return async (event) => {
    event.preventDefault()
    event.stopPropagation()

    const openedMenus = document.querySelectorAll(".context-menu")
    for(let menu of openedMenus) {
      menu.setAttribute('style', 'opacity: 0; visibility: hidden')
    }

    const content = {
      menus: value,
      mouseX: mouseX(event),
      mouseY: mouseY(event)
    }

    if(isVue3) {
        let el = document.createElement('div')
        let instance = h(ContextMenu, Object.assign(content, { el }))
        instance.appContext = vue._context
        ;(await getRender())(instance, el)
        window.document.body.appendChild(el)
    } else {
        const ContextMenuComponent = vue.extend(ContextMenu)
        let instance = new ContextMenuComponent({
            el: document.createElement('div'),
            propsData: content
        })
        window.document.body.appendChild(instance.$el)
    }

  }
}

function bind(vue) {
  return (el, { value }) => {
    const listener = createListener(value, vue)
    BoundContextMenus.set(el, listener)
    el.addEventListener("contextmenu", listener)
  }
}

function unbind(vue) {
  return (el) => {
    let listener = BoundContextMenus.get(el)
    if (listener) el.removeEventListener("contextmenu", listener)
    BoundContextMenus.delete(el)
  }
}

function update(vue) {
  return (el, { value, oldValue }) => {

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