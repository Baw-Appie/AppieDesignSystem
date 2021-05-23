<template lang="pug">
	button.button(:class="type", @click="$emit('click')" :disabled="disabled" :data-loading="isLoading")
		.flex-center
			i.fas.fa-circle-notch.fa-spin.loadingIcon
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

.flex-center {
	@apply flex items-center justify-center;
}

.button {
	@apply rounded-md text-sm font-medium px-4 py-2 transition duration-300;

	&:not([data-loading]) i:not(.loadingIcon) {
		@apply mr-2;
	}
	&[data-loading] i:not(.loadingIcon) {
		width: 0px;
		overflow: hidden;
	}

	& .loadingIcon {
		@apply transition-all;
		width: 0px;
		overflow: hidden;
	}
	&[data-loading] .loadingIcon {
		@apply mr-2;
		width: auto;
	}
}
.button.default {
	@apply bg-light-blue-200 text-light-blue-600 hover:bg-light-blue-300 hover:text-light-blue-800;
}
.button.success {
	@apply bg-green-200 text-green-600 hover:bg-green-300 hover:text-green-800;
}
.button.info {
	@apply bg-blue-200 text-blue-600 hover:bg-blue-300 hover:text-blue-800;
}
.button.warning {
	@apply bg-yellow-200 text-yellow-600 hover:bg-yellow-300 hover:text-yellow-800;
}
.button.danger {
	@apply bg-red-200 text-red-600 hover:bg-red-300 hover:text-red-800;
}
.button.dismiss {
	@apply bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800;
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
