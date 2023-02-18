<template lang="pug">
.context-menu(:style="contextMenuLocationStyle" v-click-outside='onClickOuside')
  .context-menu-scroll
    .context-menu-item(v-for='(item, index) in menus' :key='index' @click='handleClick(item)')
      .flex-center
        i.context-menu-icon.flex-center(v-if="item.icon" :class="item.icon")
        | {{ item.label || "&nbsp;" }}
</template>

<script>
import { isVue3 } from 'vue-demi'

export default {
	props: {
		menus: Array,
		mouseX: Number,
		mouseY: Number,
    el: Object,
	},
  methods: {
    handleClick(item) {
      item.handler()
      this.removeContextMenu()
    },
    onClickOuside() {
      this.removeContextMenu()
    },
    removeContextMenu () {
      if(isVue3) {
        this.el.remove()
      } else {
        this.$destroy()
        this.$el.remove()
      }
    },
  },
	computed: {
		contextMenuLocationStyle () {
			return {
				top: `${this.mouseY}px`,
				left: `${this.mouseX}px`,
			}
		}
	}
}
</script>

<style lang="postcss" scoped>
.context-menu {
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