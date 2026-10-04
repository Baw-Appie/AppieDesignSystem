<template lang="pug">
button.button(:type="buttonType" :class="adsType" :style="adsThemeStyle" :disabled="disabled")
	slot
</template>

<script setup>
import { usePrimaryTheme } from '../config.js'

defineOptions({ name: 'ApBigButton' })

const props = defineProps({
  type: {
    type: String,
    default: 'default',
    validator: (value) => {
      return ['default', 'primary', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value)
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
  }
})

const { adsType, adsThemeStyle } = usePrimaryTheme(props)
</script>

<style lang="postcss" scoped>
:focus {outline:none;}
::-moz-focus-inner {border:0;}

.flex-center {
	@apply flex items-center justify-center;
}

.button {
	@apply w-full flex-none bg-gray-900 text-white leading-6 py-2 px-3 border border-transparent rounded-xl transition duration-200 sm:w-auto hover:bg-gray-700 shadow-lg;
	i, :deep(i) {
		@apply mr-2;
	}
}

.button.default {
	@apply bg-gradient-to-tr from-ap-primary-sky-500 to-ap-primary-sky-400;
}
.button.success {
	@apply bg-gradient-to-tr from-green-500 to-green-400;
}
.button.info {
	@apply bg-gradient-to-tr from-blue-500 to-blue-400;
}
.button.warning {
	@apply bg-gradient-to-tr from-amber-500 to-amber-400;
}
.button.danger {
	@apply bg-gradient-to-tr from-red-500 to-red-400;
}
.button.dismiss {
	@apply bg-gradient-to-tr from-gray-500 to-gray-400;
}


.button[disabled] {
	@apply bg-opacity-50 !important;
}


@media (prefers-color-scheme: dark) {
	.button.default {
		@apply bg-ap-primary-blue-500 text-white hover:bg-ap-primary-blue-700 hover:text-white !important;
	}
	.button.success {
		@apply bg-green-500 text-white hover:bg-green-700 hover:text-white !important;
	}
	.button.info {
		@apply bg-blue-600 text-white hover:bg-blue-800 hover:text-white !important;
	}
	.button.warning {
		@apply bg-amber-500 text-white hover:bg-amber-700 hover:text-white !important;
	}
	.button.danger {
		@apply bg-red-500 text-white hover:bg-red-700 hover:text-white !important;
	}
	.button.dismiss {
		@apply bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-gray-200 !important;
	}

	
	.button[disabled] {
		@apply bg-opacity-50 !important;
	}
}
</style>
