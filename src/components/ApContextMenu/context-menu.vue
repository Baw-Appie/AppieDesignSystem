<template lang="pug">
.context-menu(:style="contextMenuLocationStyle" v-click-outside='onClickOuside')
  .context-menu-scroll(style="max-height: 15rem; overflow-y: scroll;")
    .context-menu-item(v-for='(item, index) in menus' :key='index' @click='handleClick(item)')
      .flex-center
        i.context-menu-icon.flex-center(v-if="item.icon" :class="item.icon")
        | {{ item.label || "&nbsp;" }}
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  menus: Array,
  mouseX: Number,
  mouseY: Number,
})

const emit = defineEmits(['close'])

// 실제 언마운트(render(null, el))와 DOM 제거는 ContextMenuService가 close 이벤트를 받아 처리한다.
const removeContextMenu = () => {
  emit('close')
}

const handleClick = (item) => {
  item.handler()
  removeContextMenu()
}

const onClickOuside = () => {
  removeContextMenu()
}

const rem2px = (rem) => {
  return rem * parseFloat(getComputedStyle(document.documentElement).fontSize)
}

const contextMenuLocationStyle = computed(() => {
  const result = {
    top: `${props.mouseY}px`,
    left: `${props.mouseX}px`,
  }

  // mouseX/Y는 페이지 좌표(pageX/Y)이므로, 뷰포트 경계와 비교할 때는 스크롤 양을 빼서 뷰포트 좌표로 변환한다.
  // 메뉴 자체는 absolute 배치이므로 top/left에는 페이지 좌표를 그대로 사용한다.
  const viewportX = props.mouseX - window.scrollX
  const viewportY = props.mouseY - window.scrollY

  if (viewportX + rem2px(15) > window.innerWidth) result.left = `${props.mouseX - rem2px(14)}px`
  if (viewportY + rem2px(16) > window.innerHeight) result.top = `${props.mouseY - rem2px(16)}px`
  return result
})

defineExpose({ handleClick, onClickOuside, removeContextMenu, rem2px })
</script>

<style lang="postcss" scoped>
.context-menu {
  z-index: 10000;
  @apply absolute shadow-2xl rounded-lg p-2 bg-white w-56;
  @supports (backdrop-filter: blur(24px)) {
		--tw-bg-opacity: 0.5;
		backdrop-filter: blur(24px);
  }
}

.context-menu-scroll {
  scrollbar-width: none;
}

.context-menu-scroll::-webkit-scrollbar {
  display: none;
}

.flex-center {
    @apply flex items-center;
}

.context-menu-item {
  @apply px-3 py-2 cursor-pointer rounded-lg text-sm transition hover:bg-gray-400 hover:bg-opacity-30 text-black;
}

.context-menu-icon {
    @apply w-5 h-5 mr-2;
}


@media (prefers-color-scheme: dark) {    
  .context-menu {
		@apply bg-gray-800;
		@supports (backdrop-filter: blur(24px)) {
			--tw-bg-opacity: 0.5;
			backdrop-filter: blur(24px);
		}
  }

  .context-menu-item {
		@apply hover:bg-black hover:bg-opacity-30 text-white !important;
  }
}
</style>
