<template lang="pug">
.ap-toast-container(:style="adsThemeStyle")
	.ap-toast
		span.icon(:class="type && type" v-if="type == 'success' || type == 'info' || type == 'warning' || type == 'danger'")
			svg(xmlns='http://www.w3.org/2000/svg' version="1.1" viewBox='0 0 512 512')
				rect(x='91' y='146' width='320' height='216' fill='currentColor')
				path(d='M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z' v-if="type === 'success'")
				path(d='M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM216 336l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24zm40-208a32 32 0 1 1 0 64 32 32 0 1 1 0-64z' v-if="type === 'info'")
				path(d='M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zm0-384c13.3 0 24 10.7 24 24l0 112c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-112c0-13.3 10.7-24 24-24zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z' v-if="type === 'warning'")
				path(d='M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM175 175c9.4-9.4 24.6-9.4 33.9 0l47 47 47-47c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-47 47 47 47c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-47-47-47 47c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l47-47-47-47c-9.4-9.4-9.4-24.6 0-33.9z' v-if="type === 'danger'")
		span.message(:class="{ action: action }") {{ text }}
		ap-button(v-if="action" :type="type || 'primary'" @click="handler && handler()") {{ action }}
</template>

<script setup>
import { computed, reactive } from 'vue'
import { usePrimaryTheme } from '../../config.js'

defineOptions({ name: 'ap-toast-template' })

const props = defineProps({
  text: String,
  action: String,
  type: String,
  handler: {
    type: Function,
    default: () => ({})
  }
})

const { adsThemeStyle } = usePrimaryTheme(props)
const overrides = reactive({})
const getOption = (key) => {
  return key in overrides ? overrides[key] : props[key]
}

const text = computed(() => getOption('text'))
const action = computed(() => getOption('action'))
const type = computed(() => getOption('type'))
const handler = computed(() => getOption('handler'))

const init = (options) => {
  if (typeof options !== 'object') return (overrides.text = options)
  const { text, action, handler, type } = options
  Object.assign(overrides, { text, action, handler, type })
}

defineExpose({ init, text, action, type, handler })
</script>

<style>
.ap-toast-area-container {
	@apply relative;
}
.ap-toast-area {
	@apply fixed left-1/2 bottom-0 w-auto z-[4000];
	/* bottom: 0.625rem;
	right: 1.25rem;
	max-width: 26.25rem;
	z-index: 4000;
	transition: transform 0.4s, opacity 0.4s ease; */
}
@media only screen and (max-width: 767px) {
	/* .ap-toast-area {
		left: 5vw;
		right: 5vw;
		width: 90vw;
	}
	.ap-toast-area .ap-toast-container {
		width: 100%;
	} */
	.ap-toast-container {
		height: 4.5rem !important;
	}
}
.ap-toast-area:hover {
	.ap-toast-container {
		@apply scale-[1] translate-y-0;
	}
	.ap-toast-container:nth-last-child(2) {
		@apply scale-[1] -translate-y-[70px];
	}
	.ap-toast-container:nth-last-child(3) {
		@apply scale-[1] -translate-y-[140px];
	}
}
.ap-toast-container {
	@apply absolute transform -translate-x-1/2 bottom-0 max-w-[100vw] px-5;
	@apply translate-y-full scale-100;
	@apply transition-all duration-300 ease-in-out;
	height: 7rem;
	&.visible {
		@apply translate-y-0 scale-[1];
	}
	&.closing {
		@apply !translate-y-full !scale-[0.8];
	}
	&:nth-last-child(1) {
		z-index: 4004;
	}
	&:nth-last-child(2) {
		@apply -translate-y-[14px] scale-[0.95];
		z-index: 4003;
	}
	&:nth-last-child(3) {
		@apply -translate-y-[28px] scale-[0.9];
		z-index: 4002;
	}
	&:nth-last-child(4) {
		@apply -translate-y-[36px] scale-[0.85];
		z-index: 4001;
	}
	&:nth-last-child(5) {
		@apply -translate-y-[46px] scale-[0.8];
		z-index: 4000;
	}
	&:nth-last-child(n+4) {
		opacity: 0
	}
}
.ap-toast {
	@apply rounded-xl text-white;
	padding: 0 1.25rem;
	border: 0;
	width: 26.25rem;
	max-width: 100%;
	height: 3.75rem;
	background-color: rgba(93, 101, 112, 0.8);
	backdrop-filter: blur(12px);
	display: flex;
	justify-content: space-between;
	align-items: center;
	box-shadow: 0 2px 16px 4px rgba(0, 0, 0, 0.15);
	transform: translateZ(0);

	.icon {
		@apply w-6 h-6 mr-3 flex-shrink-0;
		display: flex;
		align-items: center;
		justify-content: center;
		& > svg {
			@apply w-full h-full;
		}
		&.success > svg > path {
			@apply fill-green-500;
		}
		&.info > svg > path {
			@apply fill-blue-500;
		}
		&.warning > svg > path {
			@apply fill-orange-600;
		}
		&.danger > svg > path {
			@apply fill-red-500;
		}
	}

	.message {
		text-overflow: ellipsis;
		white-space: nowrap;
		overflow: hidden;
		flex: 1;
		margin: 0;
		padding: 0;
	}
	.message.action {
		max-width: 70%;
	}
}
</style>
