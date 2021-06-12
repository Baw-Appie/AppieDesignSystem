<template lang="pug">
    .relative(v-if="inputType != 'textarea'")
        input.input(:type="inputType" :class="type + (icon ? ' hasIcon' : '')" :placeholder="placeholder" :value="value" :checked="value" @input="inputType != 'checkbox' ? $emit('change', $event.target.value) : ''; $emit('input', $event)" @change="inputType == 'checkbox' ? $emit('change', $event.target.checked) : ''" @keypress="$emit('keypress', $event)" ref="inputRef" :disabled="disabled" :tabindex="tabindex")
        i.isIcon(:class="icon" v-if="icon")
    .relative(v-else)
        textarea.input(:type="inputType" :class="type + (icon ? ' hasIcon' : '')" :placeholder="placeholder" :value="value" :checked="value" @input="inputType != 'checkbox' ? $emit('change', $event.target.value) : ''; $emit('input', $event)" @change="inputType == 'checkbox' ? $emit('change', $event.target.checked) : ''" @keypress="$emit('keypress', $event)" ref="inputRef" :disabled="disabled" :tabindex="tabindex")
</template>

<script>
export default {
    name: 'ApInput',
    model: {
        prop: 'value',
        event: 'change'
    },
    props: {
        type: {
            type: String,
            default: 'default',
            validator: (value) => {
                return ['default', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value)
            }
        },
        placeholder: {
            type: String,
            default: ''
        },
        inputType: {
            type: String,
            default: 'text'
        },
        value: {
            default: ''
        },
        icon: {
            type: String,
            default: undefined
        },
        disabled: {
            type: Boolean,
            default: false
        },
        tabindex: {
            default: undefined
        }
    },
    methods: {
        focus() {
            this.$refs['inputRef'].focus()
        }
    }
}
</script>

<style lang="postcss" scoped>
textarea.input {
    @apply h-full;
}
.input {
    @apply text-sm text-black placeholder-gray-500 border border-gray-200 rounded-md py-2 pl-2 transition duration-200 focus:ring-1 focus:outline-none relative;
}
.input[disabled] {
    @apply bg-opacity-50 !important;
}
.input:not([type="checkbox"]) {
    @apply w-full;
}
.input[type="checkbox"] {
    @apply h-4 w-4 text-light-blue-600 rounded cursor-pointer focus:ring-light-blue-500 duration-300;
    &:focus:not(:checked) {
        @apply border-gray-400 !important;
    }
    &:not(:checked) {
        @apply bg-gray-200;
    }
}
.input.default {
    @apply focus:border-light-blue-500 focus:ring-light-blue-500;
}
.input.success {
    @apply focus:border-green-500 focus:ring-green-500;
    &[type="checkbox"]:checked {
        @apply bg-green-500;
    }
}
.input.info {
    @apply focus:border-blue-500 focus:ring-blue-500;
    &[type="checkbox"]:checked {
        @apply bg-blue-500;
    }
}
.input.warning {
    @apply focus:border-yellow-500 focus:ring-yellow-500;
    &[type="checkbox"]:checked {
        @apply bg-yellow-500;
    }
}
.input.danger {
    @apply focus:border-red-500 focus:ring-red-500;
    &[type="checkbox"]:checked {
        @apply bg-red-500;
    }
}
.input.dismiss {
    @apply focus:border-gray-500 focus:ring-gray-500;
    &[type="checkbox"]:checked {
        @apply bg-gray-500;
    }
}
.input.hasIcon {
    @apply pl-10;
}
.isIcon {
    @apply absolute left-3 transform text-gray-400 top-1/2 -translate-y-1/2;
}

@media (prefers-color-scheme: dark) {
    .input:not([type="checkbox"]) {
        @apply text-gray-200 border-none focus:border focus:ring-2;
        --tw-bg-opacity: 1;
        background-color: rgba(24, 33, 54, var(--tw-bg-opacity))
    }
    .input[type="checkbox"] {
        &:not(:focus) {
            @apply border-none;
            &:not(:checked) {
                @apply bg-gray-800;
            }
        }
    }
}
</style>