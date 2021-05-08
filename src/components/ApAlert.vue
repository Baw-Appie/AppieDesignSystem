<template lang="pug">
    .rounded-lg.px-5.py-3.my-3.background(:class="type")
        .flex.items-center.text(:class="type")
            i.text-2xl.icon(v-if="icon" :class="icon+' mx-3'")
            p
                slot
                
</template>

<script>
export default {
    name: "ApAlert",
    props: {
        icon: {
            type: String,
            default: undefined
        },
		type: {
			type: String,
			default: 'default',
			validator: (value) => {
				return ['default', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value)
			}
		}
    }
}
</script>

<style lang="postcss" scoped>

.default {
    &.background { @apply bg-light-blue-500; }
    &.text { @apply text-white; }
}

.success {
    &.background { @apply bg-green-500; }
    &.text { @apply text-white; }
}

.info {
    &.background { @apply bg-blue-500; }
    &.text { @apply text-white; }
}

.warning {
    &.background { @apply bg-yellow-500; }
    &.text { @apply text-white; }
}

.danger {
    &.background { @apply bg-red-500; }
    &.text { @apply text-white; }
}

.dismiss {
    &.background { @apply bg-gray-500; }
    &.text { @apply text-white; }
}


.icon {
    min-width: 32px;
    max-width: 32px;
    min-height: 32px;
    max-height: 32px;
}
</style>