<template lang="pug">
	button.button(:type="buttonType" :class="type" @click="$emit('click')" :disabled="disabled" :data-loading="isLoading")
		.loadingIcon
			.loader
		slot
</template>

<script>
export default {
	name: 'ApButton',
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
		},
		isLoading: {
			type: Boolean,
			default: false
		}
	}
}
</script>

<style lang="postcss" scoped>
:focus {outline:none;}
::-moz-focus-inner {border:0;}

.loader {
  border: 2px solid #d9d9d9;
  border-top: 2px solid black;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
/* 
@media (prefers-color-scheme: dark) {
  .loader {
    border: 2px solid #777;
    border-top: 2px solid white;
  }
} */

.flex-center {
	@apply flex items-center justify-center;
}

.button {
	@apply rounded-md text-sm font-medium px-4 py-2 transition-all relative ease-in;
	& i:not(.loadingIcon) {
		@apply mr-2;
	}
	
	& > .loadingIcon {
		@apply absolute opacity-0 z-0 transition-all ease-in left-3 transform top-1/2 -translate-y-1/2;
	}
	&[data-loading] {
		@apply pl-8 !important;
		& > .loadingIcon {
			@apply opacity-100 z-auto;
		}
	}
}

.button.default {
	@apply bg-light-blue-200 text-light-blue-600 hover:bg-light-blue-300 hover:text-light-blue-800;
	.loader {
		@apply border-light-blue-300 border-t-light-blue-500;
	}
}
.button.success {
	@apply bg-green-200 text-green-600 hover:bg-green-300 hover:text-green-800;
	.loader {
		@apply border-green-300 border-t-green-500;
	}
}
.button.info {
	@apply bg-blue-200 text-blue-600 hover:bg-blue-300 hover:text-blue-800;
	.loader {
		@apply border-blue-300 border-t-blue-500;
	}
}
.button.warning {
	@apply bg-yellow-200 text-yellow-600 hover:bg-yellow-300 hover:text-yellow-800;
	.loader {
		@apply border-yellow-300 border-t-yellow-500;
	}
}
.button.danger {
	@apply bg-red-200 text-red-600 hover:bg-red-300 hover:text-red-800;
	.loader {
		@apply border-red-300 border-t-red-500;
	}
}
.button.dismiss {
	@apply bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800;
	.loader {
		@apply border-gray-300 border-t-gray-500;
	}
}


.button[disabled] {
	@apply bg-opacity-50 !important;
}


@media (prefers-color-scheme: dark) {
	.button.default {
		@apply bg-blue-500 text-white hover:bg-blue-700 hover:text-white !important;
		.loader {
			@apply border-blue-600 border-t-blue-300;
		}
	}
	.button.success {
		@apply bg-green-500 text-white hover:bg-green-700 hover:text-white !important;
		.loader {
			@apply border-green-600 border-t-green-300;
		}
	}
	.button.info {
		@apply bg-blue-600 text-white hover:bg-blue-800 hover:text-white !important;
		.loader {
			@apply border-blue-700 border-t-blue-300;
		}
	}
	.button.warning {
		@apply bg-yellow-500 text-white hover:bg-yellow-700 hover:text-white !important;
		.loader {
			@apply border-yellow-600 border-t-yellow-300;
		}
	}
	.button.danger {
		@apply bg-red-500 text-white hover:bg-red-700 hover:text-white !important;
		.loader {
			@apply border-red-600 border-t-red-300;
		}
	}
	.button.dismiss {
		@apply bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-gray-200 !important;
		.loader {
			@apply border-gray-600 border-t-gray-300;
		}
	}

	
	.button[disabled] {
		@apply bg-opacity-50 !important;
	}
}
</style>
