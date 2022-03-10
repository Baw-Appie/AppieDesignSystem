<template lang="pug">
button.button(:type="buttonType" :class="type" @click="onClick" :disabled="disabled")
	slot
</template>

<script>
import { isVue2 } from "vue-demi"

export default {
	name: 'ApBigButton',
	props: {
		type: {
			type: String,
			default: 'default',
			validator: (value) => {
				return ['default', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value)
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
	},
    methods: {
        onClick () {
            if(isVue2) this.$emit('click')
        }
    }
}
</script>

<style lang="postcss" scoped>
:focus {outline:none;}
::-moz-focus-inner {border:0;}

.flex-center {
	@apply flex items-center justify-center;
}

.button {
	@apply w-full flex-none bg-gray-900 text-white leading-6 py-2 px-3 border border-transparent rounded-xl transition duration-200 sm:w-auto hover:bg-gray-700 shadow-lg;
	i, i::v-deep {
		@apply mr-2;
	}
}

.button.default {
	@apply bg-gradient-to-tr from-light-blue-500 to-light-blue-400;
}
.button.success {
	@apply bg-gradient-to-tr from-green-500 to-green-400;
}
.button.info {
	@apply bg-gradient-to-tr from-blue-500 to-blue-400;
}
.button.warning {
	@apply bg-gradient-to-tr from-yellow-500 to-yellow-400;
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
		@apply bg-blue-500 text-white hover:bg-blue-700 hover:text-white !important;
	}
	.button.success {
		@apply bg-green-500 text-white hover:bg-green-700 hover:text-white !important;
	}
	.button.info {
		@apply bg-blue-600 text-white hover:bg-blue-800 hover:text-white !important;
	}
	.button.warning {
		@apply bg-yellow-500 text-white hover:bg-yellow-700 hover:text-white !important;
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
