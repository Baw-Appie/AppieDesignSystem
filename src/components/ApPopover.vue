<template lang="pug">
.popover
	.popover-wrapper
		transition(name="popover-fade" mode="out-in")
			.popover-content(v-if="showPopoverContent")
				span(v-html="getText")
	.content(@mouseenter="mouseenter" @mouseleave="mouseleave")
		slot
</template>

<script setup>
import { computed, ref } from 'vue'

defineOptions({ name: 'ApPopover' })

const props = defineProps({
  text: {
    type: String,
    required: true
  }
})

const showPopoverContent = ref(false)
const getText = computed(() => props.text.replace(/\\n/g, ''))

const mouseenter = () => {
  showPopoverContent.value = true
}

const mouseleave = () => {
  showPopoverContent.value = false
}

defineExpose({ mouseenter, mouseleave })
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
