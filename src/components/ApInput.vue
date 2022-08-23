<template lang="pug">
.relative-container(v-if="inputType == 'textarea'")
    textarea.input(:type="inputType" :class="type + (icon ? ' hasIcon' : '')" :placeholder="placeholder" :value="modelValue" :name="name" :checked="modelValue" @input="$emit('update:modelValue', $event.target.value); $emit('input', $event)" @keypress="$emit('keypress', $event)" ref="inputRef" :disabled="disabled" :tabindex="tabindex")
.relative-container.inline-container(v-else-if="inputType == 'radio'")
    input.input(type="radio" :class="type" :value="radioValue" :checked="radioValue == modelValue" :name="name" @change="$emit('update:modelValue', $event.target.value); $emit('change', $event.target.value)" ref="inputRef" :disabled="disabled" :tabindex="tabindex")
.relative-container.inline-container(v-else-if="inputType == 'checkbox'")
    input.input(type="checkbox" :class="type" :value="modelValue" :checked="modelValue" :name="name" @input="$emit('input', $event)" @change="$emit('update:modelValue', $event.target.checked); $emit('change', $event.target.checked)" ref="inputRef" :disabled="disabled" :tabindex="tabindex")
.relative-container(v-else-if="inputType == 'custom'")
    .input(:type="inputType" :class="type + (icon ? ' hasIcon' : '')" :name="name" ref="inputRef" :disabled="disabled" tabindex="0")
        slot
    i.isIcon(:class="icon" v-if="icon")
.flex-container.group(v-else) 
    .prefix-box-container(v-if="prefix")
        span.prefix {{ prefix }}
    .prefix-box-content
        input.input(:type="inputType" :class="type + (icon ? ' hasIcon' : '') + (prefix ? ' hasPrefix' : '') + (suffix ? ' hasSuffix' : '')" :placeholder="placeholder" :value="modelValue" :name="name" :checked="modelValue" @input="$emit('update:modelValue', $event.target.value); $emit('input', $event)" @keypress="$emit('keypress', $event)" ref="inputRef" :disabled="disabled" :tabindex="tabindex" :autocomplete="autocomplete")
        i.isIcon(:class="icon" v-if="icon")
    .prefix-box-container(v-if="suffix")
        span.suffix {{ suffix }}
</template>

<script>
export default {
    name: 'ApInput',
    model: {
        prop: 'modelValue',
        event: 'update:modelValue',
    },
    props: {
        type: {
            type: String,
            default: 'default',
            validator: (value) => {
                return ['default', 'success', 'info', 'warning', 'danger', 'dismiss'].includes(value.split(" ")[0])
            }
        },
        placeholder: {
            type: String,
            default: ''
        },
        name: {
            type: String,
            default: ''
        },
        inputType: {
            type: String,
            default: 'text'
        },
        radioValue: {
            default: ''
        },
        modelValue: {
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
        },
        autocomplete: {
            type: String,
            default: undefined
        },
        prefix: {
            type: String,
            default: undefined
        },
        suffix: {
            type: String,
            default: undefined
        },
        value: {
            
        }
    },
    mounted () {
        if(this.value) this.$emit("update:modelValue", this.value)
    },
    methods: {
        focus() {
            this.$refs['inputRef'].focus()
        },
        updateValue (newValue) {
            this.$emit("change", newValue)
            this.$emit("update:modelValue", newValue)
        }
    }
}
</script>

<style lang="postcss" scoped>
.relative-container {
    @apply relative
}
.inline-container {
    @apply inline
}

.flex-container {
    @apply flex
}
.prefix-box-container {
    @apply flex rounded-md shadow-sm relative
}
.prefix-box-content {
    @apply relative flex-grow
}

.prefix-wrapper {
    @apply flex rounded-md shadow-sm relative;
}
.prefix {
    @apply inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm
}
.suffix {
    @apply inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm
}


input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type=number] {
  -moz-appearance: textfield;
}

textarea.input {
    @apply h-full;
}
.input:not([type="radio"]) {
    @apply text-sm text-black placeholder-gray-500 border border-gray-300 rounded-md p-2 transition duration-200 focus:ring-1 focus:outline-none relative;
}
.input[type="radio"] {
    @apply transition border-0;
    &:not(:checked) {
        @apply bg-gray-200;
    }
}
.input[disabled] {
    @apply bg-opacity-50 !important;
}
.input:not([type="checkbox"]):not([type="radio"]) {
    @apply w-full bg-white;
}
.input[type="checkbox"] {
    @apply h-4 w-4 text-light-blue-600 rounded cursor-pointer focus:ring-light-blue-500 duration-300 border-0;
    &:not(:checked) {
        @apply bg-gray-200;
    }
}
.input.gray {
    @apply bg-gray-100 border-transparent !important;
}
.input.default {
    @apply focus:border-light-blue-500 focus:ring-light-blue-500;
    &[type="radio"] {
        @apply ring-light-blue-500 text-light-blue-500;
    }
}
.input.success {
    @apply focus:border-green-500 focus:ring-green-500;
    &[type="checkbox"]:checked {
        @apply bg-green-500;
    }
    &[type="radio"] {
        @apply ring-green-500 text-green-500;
    }
}
.input.info {
    @apply focus:border-blue-500 focus:ring-blue-500;
    &[type="checkbox"]:checked {
        @apply bg-blue-500;
    }
    &[type="radio"] {
        @apply ring-blue-500 text-blue-500;
    }
}
.input.warning {
    @apply focus:border-yellow-500 focus:ring-yellow-500;
    &[type="checkbox"]:checked {
        @apply bg-yellow-500;
    }
    &[type="radio"] {
        @apply ring-yellow-500 text-yellow-500;
    }
}
.input.danger {
    @apply focus:border-red-500 focus:ring-red-500;
    &[type="checkbox"]:checked {
        @apply bg-red-500;
    }
    &[type="radio"] {
        @apply ring-red-500 text-red-500;
    }
}
.input.dismiss {
    @apply focus:border-gray-500 focus:ring-gray-500;
    &[type="checkbox"]:checked {
        @apply bg-gray-500;
    }
    &[type="radio"] {
        @apply ring-gray-500 text-gray-500;
    }
}
.input.hasIcon {
    @apply pl-10;
}
.input.hasPrefix {
    @apply rounded-l-none;
}
.input.hasSuffix {
    @apply rounded-r-none z-10;
}
.isIcon {
    @apply absolute left-3 transform text-gray-400 top-1/2 -translate-y-1/2;
}

@media (prefers-color-scheme: dark) {
    .input:not([type="checkbox"]):not([type="radio"]) {
        @apply text-gray-200 focus:border-transparent focus:ring-2 bg-black border-gray-700;
    }
    .input[type="radio"] {
        @apply text-gray-200 border-none focus:border focus:ring-2;
        --tw-bg-opacity: 1;
        &:not(:checked) {
            background-color: rgba(24, 33, 54, var(--tw-bg-opacity))
        }
    }
    .input[type="checkbox"] {
        &:not(:focus) {
            @apply border-none;
            &:not(:checked) {
                @apply bg-gray-800;
            }
        }
    }
    .input.gray {
        @apply border-transparent !important;
        background-color: rgba(13, 17, 28, var(--tw-bg-opacity)) !important;
    }

    .prefix, .suffix {
        @apply border-gray-700 bg-gray-900 text-gray-300;
    }
}
</style>