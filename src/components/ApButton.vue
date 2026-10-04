<template lang="pug">
button.button(:type="buttonType" :class="adsType" :style="adsThemeStyle" :disabled="disabled || isLoading" :data-loading="isLoading" ref="button")
	.loadingIcon
		.loader
	slot
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { usePrimaryTheme } from '../config.js'

defineOptions({ name: 'ApButton' })

const props = defineProps({
  type: {
    type: String,
    default: 'default',
    validator: (value) => {
      return ['default', 'primary', 'success', 'info', 'warning', 'danger', 'dismiss', 'small'].includes(value.split(" ")[0])
    }
  },
  buttonType: {
    type: String,
    default: 'submit',
    validator: (value) => {
      return ['submit', 'button', 'reset'].includes(value)
    }
  },
  disabled: {
    type: Boolean,
    default: false
  },
  isLoading: {
    type: Boolean,
    default: false
  }
})

const { adsType, adsThemeStyle } = usePrimaryTheme(props)
const button = ref(null)

const focus = () => {
  nextTick(() => button.value.focus())
}

defineExpose({ focus })
</script>

<style lang="postcss" scoped>
:focus {
  outline: none;
}

::-moz-focus-inner {
  border: 0;
}

.loader {
  border: 2px solid #d9d9d9;
  border-top: 2px solid black;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.flex-center {
  @apply flex items-center justify-center;
}

.button {
  @apply rounded-md text-sm font-medium px-4 py-2 transition-all relative ease-in;

  i:not(.loadingIcon),
  :deep(i:not(.loadingIcon)) {
    @apply mr-2;
  }

  &>.loadingIcon {
    @apply absolute opacity-0 z-0 transition-all ease-in left-3 transform top-1/2 -translate-y-1/2;
  }

  &[data-loading="true"] {
    @apply pl-8 !important;

    &>.loadingIcon {
      @apply opacity-100 z-auto;
    }
  }
}

.button.small {
  @apply text-xs px-2 py-1
}

.light {
  &.button.default {
    @apply bg-ap-primary-sky-200 text-ap-primary-sky-600 hover:bg-ap-primary-sky-300 hover:text-ap-primary-sky-800 dark:bg-ap-primary-sky-600/50 dark:text-white dark:hover:bg-ap-primary-sky-600/30 dark:hover:text-white;

    .loader {
      @apply border-ap-primary-sky-600 border-t-transparent;
    }
  }

  &.button.success {
    @apply bg-green-200 text-green-600 hover:bg-green-300 hover:text-green-800 dark:bg-green-600/50 dark:text-white dark:hover:bg-green-600/30 dark:hover:text-white;

    .loader {
      @apply border-green-600 border-t-transparent;
    }
  }

  &.button.info {
    @apply bg-blue-200 text-blue-600 hover:bg-blue-300 hover:text-blue-800 dark:bg-blue-600/50 dark:text-white dark:hover:bg-blue-600/30 dark:hover:text-white;

    .loader {
      @apply border-blue-600 border-t-transparent;
    }
  }

  &.button.warning {
    @apply bg-amber-200 text-amber-600 hover:bg-amber-300 hover:text-amber-800 dark:bg-amber-600/50 dark:text-white dark:hover:bg-amber-600/30 dark:hover:text-white;

    .loader {
      @apply border-amber-600 border-t-transparent;
    }
  }

  &.button.danger {
    @apply bg-red-200 text-red-600 hover:bg-red-300 hover:text-red-800 dark:bg-red-600/50 dark:text-white dark:hover:bg-red-600/30 dark:hover:text-white;

    .loader {
      @apply border-red-600 border-t-transparent;
    }
  }

  &.button.dismiss {
    @apply bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800 dark:bg-gray-600/50 dark:text-white dark:hover:bg-gray-600/30 dark:hover:text-white;

    .loader {
      @apply border-gray-600 border-t-transparent;
    }
  }
}


.button[disabled] {
  @apply bg-opacity-50 !important;
}

.loader {
  @apply border-white border-t-transparent;
}

.button.default {
  @apply bg-ap-primary-blue-500 text-white hover:bg-ap-primary-blue-700 hover:text-white;
}

.button.success {
  @apply bg-green-500 text-white hover:bg-green-700 hover:text-white;
}

.button.info {
  @apply bg-blue-600 text-white hover:bg-blue-800 hover:text-white;
}

.button.warning {
  @apply bg-amber-500 text-white hover:bg-amber-700 hover:text-white;
}

.button.danger {
  @apply bg-red-500 text-white hover:bg-red-700 hover:text-white;
}

.button.dismiss {
  @apply bg-gray-200 text-gray-600 hover:bg-gray-300 hover:text-gray-800;

  .loader {
    @apply border-gray-600 border-t-transparent;
  }
}

@media (prefers-color-scheme: dark) {
  .button.dismiss {
    @apply bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-gray-200;
  }
}
</style>
