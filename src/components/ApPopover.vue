<template lang="pug">
.popover
	.popover-wrapper
		transition(name="popover-fade" mode="out-in")
			.popover-content(v-if="showPopoverContent")
				span(v-html="getText")
	.content(@mouseenter="mouseenter" @mouseleave="mouseleave")
		slot
</template>

<script>
export default {
	name: "ApPopover",
	props: {
		text: {
			type: String,
			required: true
		}
	},
	data () {
		return {
			showPopoverContent: false,
		}
	},
	methods: {
		mouseenter () {
			if(!this.showPopoverContent) this.showPopoverContent = true
		},
		mouseleave () {
			if(this.showPopoverContent) this.showPopoverContent = false
		}
	},
	computed: {
		getText () {
			return this.text.replace(/\\n/g, "")
		}
	}
}
</script>

<style lang="postcss" scoped>
.popover {
	@apply inline-block relative;
}
.popover-wrapper {
	@apply absolute;
	z-index: 500;
	bottom: 125%;
	left: 50%;
	transform: translateX(-50%);
}
.popover-content {
	@apply inline-block bg-zinc-800 text-white rounded-lg py-2 px-3 text-sm whitespace-pre text-center;
}

.popover-fade-enter-active,
.popover-fade-enter-from-active, /* vue3 */
.popover-fade-leave-active {
  transition: all .4s;
}
.popover-fade-enter,
.popover-fade-enter-from, /* vue3 */
.popover-fade-leave-active {
  opacity: 0;
}
.popover-fade-enter,
.popover-fade-enter-from /* vue3 */ {
  transform: translateY(5px);
}
.popover-fade-leave-active {
  transform: translateY(5px);
}

</style>