<template lang="pug">
button.button(:type="buttonType" :class="type" @click="onClick" :disabled="disabled" :data-loading="isLoading" ref="button")
	.loadingIcon
		.loader
	slot
</template>

<script>
import { isVue2 } from "vue-demi"

export default {
	name: 'ApButton',
	props: {
		type: {
			type: String,
			default: 'default',
			validator: (value) => {
				return ['default', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value.split(" ")[0])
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
	},
    methods: {
        onClick () {
            if(isVue2) this.$emit('click')
        },
        focus () {
            this.$nextTick(() => this.$refs.button.focus())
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

.flex-center {
	@apply flex items-center justify-center;
}

.button {
	@apply rounded-md text-sm font-medium px-4 py-2 transition-all relative ease-in;
    i:not(.loadingIcon), i:not(.loadingIcon)::v-deep {
        @apply mr-2;
    }
	
	& > .loadingIcon {
		@apply absolute opacity-0 z-0 transition-all ease-in left-3 transform top-1/2 -translate-y-1/2;
        --tw-translate-x: 0;
        --tw-translate-y: 0;
        --tw-rotate: 0;
        --tw-skew-x: 0;
        --tw-skew-y: 0;
        --tw-scale-x: 1;
        --tw-scale-y: 1;
	}
	&[data-loading="true"] {
		@apply pl-8 !important;
		& > .loadingIcon {
			@apply opacity-100 z-auto;
		}
	}
}

.button.small {
	@apply text-xs px-2 py-1
}

.light {
    &.button.default {
        @apply bg-light-blue-200 text-light-blue-600 hover:bg-light-blue-300 hover:text-light-blue-800;
        .loader {
            @apply border-light-blue-600 border-t-transparent;
        }
        @media (prefers-color-scheme: dark) {
            background-color: rgba(38, 63, 76, var(--tw-bg-opacity));
            color: #DBEAFE;
            &:hover {
                background-color: rgba(63, 106, 126, var(--tw-bg-opacity));
                color: #DBEAFE;
            }
        }
    }
    &.button.success {
        @apply bg-green-200 text-green-600 hover:bg-green-300 hover:text-green-800;
        .loader {
            @apply border-green-600 border-t-transparent;
        }
        @media (prefers-color-scheme: dark) {
            background-color: rgba(25, 36, 31, var(--tw-bg-opacity));
            color: #D1FAE5;
            &:hover {
                background-color: rgba(84, 122, 104, var(--tw-bg-opacity));
                color: #D1FAE5;
            }
        }
    }
    &.button.info {
        @apply bg-blue-200 text-blue-600 hover:bg-blue-300 hover:text-blue-800;
        .loader {
            @apply border-blue-600 border-t-transparent;
        }
        @media (prefers-color-scheme: dark) {
            background-color: rgba(38, 63, 76, var(--tw-bg-opacity));
            color: #DBEAFE;
            &:hover {
                background-color: rgba(63, 106, 126, var(--tw-bg-opacity));
                color: #DBEAFE;
            }
        }
    }
    &.button.warning {
        @apply bg-yellow-200 text-yellow-600 hover:bg-yellow-300 hover:text-yellow-800;
        .loader {
            @apply border-yellow-600 border-t-transparent;
        }
        @media (prefers-color-scheme: dark) {
            background-color: rgba(38, 35, 21, var(--tw-bg-opacity));
            color: #FEF3C7;
            &:hover {
                background-color: rgba(127, 115, 69, var(--tw-bg-opacity));
                color: #FEF3C7;
            }
        }
    }
    &.button.danger {
        @apply bg-red-200 text-red-600 hover:bg-red-300 hover:text-red-800;
        .loader {
            @apply border-red-600 border-t-transparent;
        }
        @media (prefers-color-scheme: dark) {
            background-color: rgba(38, 30, 30, var(--tw-bg-opacity));
            color: #FEE2E2;
            &:hover {
                background-color: rgba(127, 101, 101, var(--tw-bg-opacity));
                color: #FEE2E2;
            }
        }
    }
    &.button.dismiss {
        @apply bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800;
        .loader {
            @apply border-gray-600 border-t-transparent;
        }
        @media (prefers-color-scheme: dark) {
            background-color: rgba(34, 35, 35, var(--tw-bg-opacity));
            color: #F3F4F6;
            &:hover {
                background-color: rgba(115, 116, 118, var(--tw-bg-opacity));
                color: #F3F4F6;
            }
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
    @apply bg-blue-500 text-white hover:bg-blue-700 hover:text-white;
}
.button.success {
    @apply bg-green-500 text-white hover:bg-green-700 hover:text-white;
}
.button.info {
    @apply bg-blue-600 text-white hover:bg-blue-800 hover:text-white;
}
.button.warning {
    @apply bg-yellow-500 text-white hover:bg-yellow-700 hover:text-white;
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
