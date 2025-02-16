<template lang="pug">
.ap-toast-container
	.ap-toast(:class="type && type")
		span.message(:class="{ action: action }") {{ text }}
		ap-button(v-if="action" :type="type || 'primary'" @click="handler && handler()") {{ action }}
</template>

<script>
export default {
  name: 'ap-toast-template',
  // data: () => ({
  //   text: '',
  //   action: '',
  //   type: '',
  //   handler: () => ({}),
  // }),
  props: {
  	text: String,
  	action: String,
  	type: String,
  	handler: {
  		type: Function,
  		default: () => ({})
  	}
  },
  methods: {
    init(options) {
      if (typeof options !== 'object') return (this.text = options)
      const { text, action, handler, type } = options
      this.text = text
      this.action = action
      this.handler = handler
      this.type = type
    },
  },
}
</script>

<style lang="postcss">
.ap-toast-area {
	@apply fixed;
	bottom: 0.625rem;
	right: 1.25rem;
	max-width: 26.25rem;
	z-index: 4000;
	transition: transform 0.4s, opacity 0.4s ease;
}
@media only screen and (max-width: 767px) {
	.ap-toast-area {
		left: 5vw;
		right: 5vw;
		width: 90vw;
	}
	.ap-toast-area .ap-toast-container {
		width: 100%;
	}
}
.ap-toast-area:hover {
	.ap-toast-container {
		transform: translate3d(0, 0, 0) scale(1);
	}
	.ap-toast-container:nth-last-child(2) {
		transform: translate3d(0, -80px, 0) scale(1);
	}
	.ap-toast-container:nth-last-child(3) {
		transform: translate3d(0, -160px, 0) scale(1);
	}
}
.ap-toast-container {
	@apply opacity-0 absolute bottom-0 right-0;
	transform: translate3d(0, 100%, 0) scale(1);
	transition: all 0.4s ease;
	height: 4.5rem;
	&.visible {
		opacity: 1;
		transform: none;
	}
	&:nth-last-child(1) {
		z-index: 4004;
	}
	&:nth-last-child(2) {
		transform: translate3d(0, -14px, 0) scale(0.95);
		z-index: 4003;
	}
	&:nth-last-child(3) {
		transform: translate3d(0, -28px, 0) scale(0.9);
		z-index: 4002;
	}
	&:nth-last-child(4) {
		transform: translate3d(0, -36px, 0) scale(0.85);
		z-index: 4001;
	}
	&:nth-last-child(5) {
		transform: translate3d(0, -46px, 0) scale(0.8);
		z-index: 4000;
	}
	&:nth-last-child(n+4) {
		visibility: hidden;
	}
}
.ap-toast {
	@apply rounded-xl bg-light-blue-500 text-white;
	padding: 0 1.25rem;
	border: 0;
	width: 26.25rem;
	max-width: 100%;
	height: 3.75rem;
	color: #000;
	background-color: #FFF;
	display: flex;
	justify-content: space-between;
	align-items: center;
	box-shadow: 0 4px 9px rgba(0,0,0,0.12);
	font-size: 0.875rem;
	box-sizing: border-box;

	&.success {
		@apply bg-green-500 text-white;
	}
	&.info {
		@apply bg-blue-500 text-white;
	}
	&.warning {
		@apply bg-amber-600 text-white;
	}
	&.danger {
		@apply bg-red-500 text-white;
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