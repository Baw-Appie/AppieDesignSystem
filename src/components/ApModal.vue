<template lang="pug">
transition(name='modal')
  .modal-mask(:style="adsThemeStyle")
    .modal-wrapper
      .modal-container
        .modal-icon(:class="`modal-icon-${resolvedIconColor}`" v-if="$slots.icon")
          slot(name='icon')
        .modal-content
          .modal-header
            slot(name='header')
              | default header
          .modal-body
            slot(name='body')
              | default body
          .modal-footer(ref="footer")
            slot(name='footer')
              .button-flex
                ap-button {{ dismissText }}
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { normalizePrimaryType, projectDefault, usePrimaryTheme } from '../config.js'

defineOptions({ name: 'ApModal' })

const props = defineProps({
  dismissText: {
    type: String,
    default: () => projectDefault('modal', 'dismissText'),
  },
  iconColor: {
    type: String,
    default: 'info',
    validator: (value) => {
      return ['default', 'primary', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value)
    }
  },
  autoClose: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['close'])
const { adsThemeStyle } = usePrimaryTheme(props)
const footer = ref(null)
const resolvedIconColor = computed(() => normalizePrimaryType(props.iconColor))

onMounted(() => {
  if (props.autoClose) {
    const buttons = footer.value.querySelectorAll('button')
    for (const el of buttons) el.onclick = () => emit('close')
  }
})
</script>

<style lang="postcss" scoped>
.title {
  @apply text-2xl font-bold
}
.button-flex {
  @apply flex justify-end;
}
.modal-content {
  @apply flex-grow;
}
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, .5);
  overflow-y: auto;
  overscroll-behavior-y: contain;
  transition: opacity .3s ease;
  z-index: 3000;
}

.modal-wrapper {
  display: flex;
  min-height: 100%;
  padding: 1rem 0;
  box-sizing: border-box;
}

.modal-container {
  width: 30rem;
  max-width: 90vw;
  margin: auto;
  padding: 20px 20px;
  border-radius: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
  transition: all .3s ease;
  box-sizing: border-box;
  background-color: white;
  @apply bg-white flex;
}

.modal-icon {
  @apply mx-auto flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full mr-3;
  &.modal-icon-default {
    @apply bg-opacity-90 bg-ap-primary-sky-200;
  }
  &.modal-icon-success {
    @apply bg-opacity-90 bg-green-200;
  }
  &.modal-icon-info {
    @apply bg-opacity-90 bg-blue-200;
  }
  &.modal-icon-warning {
    @apply bg-opacity-90 bg-amber-200;
  }
  &.modal-icon-danger {
    @apply bg-opacity-90 bg-red-200;
  }
  &.modal-icon-dismiss {
    @apply bg-opacity-90 bg-gray-200;
  }
}
.modal-icon {
  & > i {
    @apply h-6 w-6 flex items-center justify-center;
  }
  
  &.modal-icon-default > i {
    @apply text-ap-primary-sky-600;
  }
  &.modal-icon-success > i {
    @apply text-green-600;
  }
  &.modal-icon-info > i {
    @apply text-blue-600;
  }
  &.modal-icon-warning > i {
    @apply text-amber-600;
  }
  &.modal-icon-danger > i {
    @apply text-red-600;
  }
  &.modal-icon-dismiss > i {
    @apply text-gray-600;
  }
}

.modal-body {
  margin: 10px 0;
  @apply text-sm text-gray-600;
}

.modal-enter,
.modal-enter-from, /* vue3 */
.modal-leave-active {
  opacity: 0;
}

.modal-enter .modal-container,
.modal-enter-from .modal-container, /* vue3 */
.modal-leave-active .modal-container {
  -webkit-transform: scale(1.1);
  transform: scale(1.1);
}

.modal-enter-active,
.modal-enter-from-active, /* vue3 */
.modal-leave-active {
    transition: opacity .3s ease;
    .animation-content,
    .animation-content {
        transition: transform .3s ease;
    }
}
.modal-enter,
.modal-enter-from, /* vue3 */
.modal-leave-active {
    opacity: 0;
    .animation-content,
    .animation-content {
        transform: scale(1.05);
    }
}

@media (prefers-color-scheme: dark) {
  .modal-container {
    background-color: rgba(7, 9, 15, var(--tw-bg-opacity))
  }
  .modal-header {
    @apply text-white;
  }
  .modal-body {
    @apply text-sm text-gray-300;
  }
}
</style>
