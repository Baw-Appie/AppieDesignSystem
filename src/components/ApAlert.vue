<template lang="pug">
.background(:class="adsType" :style="adsThemeStyle")
    .text(:class="adsType")
        i.icon(v-if="icon" :class="icon")
        p
            slot
                
</template>

<script setup>
import { usePrimaryTheme } from '../config.js'

defineOptions({ name: 'ApAlert' })

const props = defineProps({
  icon: {
    type: String,
    default: undefined
  },
  type: {
    type: String,
    default: 'default',
    validator: (value) => {
      return ['default', 'primary', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value)
    }
  }
})

const { adsType, adsThemeStyle } = usePrimaryTheme(props)
</script>

<style lang="postcss" scoped>
.background {
    @apply rounded-lg py-3 px-5 my-3;
}
.text {
    @apply flex items-center h-full;
}
.icon {
    @apply text-2xl mr-3;
}

.default {
    &.background { @apply bg-ap-primary-sky-500; }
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
    &.background { @apply bg-amber-600; }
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
