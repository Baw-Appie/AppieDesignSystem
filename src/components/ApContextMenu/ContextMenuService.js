import { h, render } from "vue"
import ContextMenu from './context-menu.vue'

const directiveHooks = {
  beforeMount: 'beforeMount',
  updated: 'updated',
  unmounted: 'unmounted'
}

const BoundContextMenus = new Map()

// 현재 열려 있는 컨텍스트 메뉴의 컨테이너 엘리먼트 목록
const OpenedContextMenus = new Set()

// render(null, el)로 언마운트해야 beforeUnmount 훅(v-click-outside의 document 리스너 해제 등)이 실행된다.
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

    // 우클릭은 click 이벤트를 발생시키지 않아 기존 메뉴의 click-outside가 동작하지 않으므로,
    // 새 메뉴를 열기 전에 기존 메뉴를 직접 언마운트한다.
    destroyAllContextMenus()

    // 리스너 생성 시점의 값이 아니라, updated 훅에서 갱신된 최신 값을 사용한다.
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