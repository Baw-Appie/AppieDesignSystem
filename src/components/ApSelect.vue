<template lang="pug">
.mainBlock(v-click-outside='clickedOutside' @keydown='handleKeydown' tabindex='0' :style="adsThemeStyle" ref="root")
    ap-input(inputType="custom" @click='showOptions = !showOptions' :class="showOptions ? 'focus' : ''")
      .flex-center.pr-6
        template(v-if="icon && !hideIconTemp")
          img.iconStyle(:src="icon+modelValue+'.svg'" :class="iconReverse ? 'iconReverse' : ''" @error="iconError")
        span.truncate {{ modelValue && modelValue != "" && options[modelValue] ? options[modelValue] : placeholder }}
    .downIcon(:class="showOptions ? 'rotate' : ''")
      svg(aria-hidden='true' focusable='false' role='img' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512')
        path(fill='currentColor' d='M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z')
    Transition(name="popup-fade-in")
      .popup(v-show='showOptions' style="top: 110%; z-index: 5000;")
        ap-input.mb-2(v-if="searchable" ref="searchInput" v-model="searchQuery" :placeholder="searchPlaceholder" autocomplete="off")
        .itemList(style="max-height: 15rem; overflow-y: scroll;")
          .itemStyle(v-for='(key, index) in optionKeys' :key='key' @click='handleClick(key)' :class="{ 'focused': index === focusedOptionIndex }")
            .flex-center
              template(v-if="icon")
                img.iconStyle(:src="icon+key+'.svg'" :class="iconReverse ? 'iconReverse' : ''" @error="iconErrorIndex")
              span.truncate {{ options[key] || "&nbsp;" }}
          .px-3.py-2.text-sm.text-gray-500(v-if="!optionKeys.length") {{ noSearchResultText }}
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { projectDefault, usePrimaryTheme } from '../config.js'

defineOptions({ name: 'ApSelect' })

const props = defineProps({
  modelValue: {
    type: String,
    required: false,
  },
  options: {
    type: Object,
    required: true,
  },
  placeholder: {
    type: String,
    required: false,
    default: () => projectDefault('select', 'placeholder'),
  },
  searchable: {
    type: Boolean,
    default: false,
  },
  searchPlaceholder: {
    type: String,
    default: () => projectDefault('select', 'searchPlaceholder'),
  },
  noSearchResultText: {
    type: String,
    default: () => projectDefault('select', 'noSearchResultText'),
  },
  icon: {
    type: String,
    required: false,
  },
  iconReverse: {
    type: Boolean,
    required: false,
    default: false
  },
  value: {

  }
})

const emit = defineEmits(['update:modelValue', 'chosen'])
const { adsThemeStyle } = usePrimaryTheme(props)
const root = ref(null)
const searchInput = ref(null)
const showOptions = ref(false)
const searchQuery = ref('')
const hideIconTemp = ref(false)
const focusedOptionIndex = ref(-1)

const optionKeys = computed(() => {
  const keys = Object.keys(props.options)
  const query = searchQuery.value.trim().toLowerCase()
  return props.searchable && query
    ? keys.filter(key => String(props.options[key] ?? '').toLowerCase().includes(query))
    : keys
})

const reset = () => {
  emit('update:modelValue', '')
}

const handleClick = (item) => {
  emit('update:modelValue', item)
  emit('chosen', item)
  showOptions.value = !showOptions.value
  hideIconTemp.value = false
  focusedOptionIndex.value = -1
  if (props.searchable) root.value.focus()
}

const clickedOutside = () => {
  showOptions.value = false
  focusedOptionIndex.value = -1
}

const iconError = () => {
  hideIconTemp.value = true
}

const iconErrorIndex = (event) => {
  // 1x1 transparent GIF
  event.target.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw=='
}

const handleKeydown = (event) => {
  if (event.isComposing || event.keyCode === 229 || (event.key === ' ' && event.target.tagName === 'INPUT')) return
  const keys = optionKeys.value

  if (!showOptions.value && (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown')) {
    event.preventDefault()
    showOptions.value = true
    focusedOptionIndex.value = keys.length ? 0 : -1
    return
  }

  if (!showOptions.value) return

  switch (event.key) {
  case 'ArrowDown':
    event.preventDefault()
    focusedOptionIndex.value = keys.length ? (focusedOptionIndex.value + 1) % keys.length : -1
    break
  case 'ArrowUp':
    event.preventDefault()
    focusedOptionIndex.value = focusedOptionIndex.value <= 0 ? keys.length - 1 : focusedOptionIndex.value - 1
    break
  case 'Enter':
  case ' ':
    event.preventDefault()
    if (focusedOptionIndex.value >= 0 && focusedOptionIndex.value < keys.length) {
      handleClick(keys[focusedOptionIndex.value])
    }
    break
  case 'Escape':
    event.preventDefault()
    showOptions.value = false
    focusedOptionIndex.value = -1
    if (props.searchable) root.value.focus()
    break
  }
}

watch(showOptions, (isOpen) => {
  if (!isOpen) searchQuery.value = ''
  else if (props.searchable) nextTick(() => searchInput.value?.focus())
})

watch(optionKeys, (keys) => {
  focusedOptionIndex.value = showOptions.value && keys.length ? 0 : -1
})

onMounted(() => {
  if (props.value) emit('update:modelValue', props.value)
})

defineExpose({ reset, handleClick, clickedOutside, iconError, iconErrorIndex, handleKeydown })
</script>

<style lang="postcss" scoped>
.mainBlock {
  @apply relative min-w-0 select-none;
}
.mainBlock:focus {
  @apply outline-none;
}
.flex-center {
  @apply flex items-center;
}
.downIcon {
  @apply absolute right-3 transform w-3 h-3 top-1/2 -translate-y-1/2;
  @apply transition-transform duration-200 ease-in-out;
}
.downIcon.rotate {
  @apply rotate-180;
}
.popup {
  @apply absolute shadow-2xl rounded-lg w-full p-2 bg-white;
  @supports (backdrop-filter: blur(24px)) {
    --tw-bg-opacity: 0.5;
    backdrop-filter: blur(24px);
  }
}
.itemStyle {
  @apply px-3 py-2 cursor-pointer rounded-lg text-sm transition hover:bg-gray-400 hover:bg-opacity-30;
}
.itemStyle.focused {
  @apply bg-ap-primary-blue-500 bg-opacity-20 text-ap-primary-blue-700;
}
.iconStyle {
  @apply w-5 h-5 mr-2 shrink-0;
}
.itemList {
  scrollbar-width: none;
}
.itemList::-webkit-scrollbar {
  display: none;
}

@media (prefers-color-scheme: dark) {
.iconReverse {
  filter: invert(1);
}
}

@media (prefers-color-scheme: dark) {    
  .itemStyle {
    @apply hover:bg-black hover:bg-opacity-30 !important;
  }
  
  .itemStyle.focused {
    @apply bg-ap-primary-blue-600 bg-opacity-30 text-ap-primary-blue-300;
  }

  .popup {
    @apply bg-gray-800;
    @supports (backdrop-filter: blur(24px)) {
      --tw-bg-opacity: 0.5;
      backdrop-filter: blur(24px);
    }
  }
}

.popup-fade-in-enter-active,
.popup-fade-in-leave-active {
  transition: opacity 0.15s ease;
}

.popup-fade-in-enter-from,
.popup-fade-in-leave-to {
  opacity: 0;
  scale: 0.95;
}

.popup-fade-in-enter-to,
.popup-fade-in-leave-from {
  opacity: 1;
  scale: 1;
}

.popup-fade-in-enter-active {
  transition: all 0.15s ease;
}

.popup-fade-in-leave-active {
  transition: all 0.15s ease;
}

.popup-fade-in-enter-from {
  transform: translateY(-10px);
}

.popup-fade-in-leave-to {
  transform: translateY(-10px);
}
</style>
