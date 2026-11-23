<template lang="pug">
div
    .tab-container
        .tab-flex
            template(v-for="(item, index) in titles")
                .item-wrapper(@click="select(item)" :class="{ disabled }" v-if="!item.hidden")
                    .tab-item(:class="{ active: isSelected(item.value) }")
                        component(:is="item.icon" v-show="item.icon" class="icon")
                        .tab-item-label {{ item.label }}
    slot
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { AP_TABS_KEY } from './tabs.js'

defineOptions({ name: 'ApTabs' })

const props = defineProps({
  disabled: Boolean,
  prerender: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['label-selected'])
const titles = ref([])
const selected = ref('')
const subscribers = []
const children = []
let mounted = false

const isSelected = (value) => value === selected.value

const select = (item, defaultSetting = false) => {
  if (!item || (props.disabled && !defaultSetting)) return
  const { value, label } = item
  if (!defaultSetting && selected.value !== value) {
    emit('label-selected', { label, value })
  }
  selected.value = value
  subscribers.forEach(handler => {
    if (typeof handler === 'function') handler()
  })
}

const appendTabs = (defaultSetting) => {
  titles.value = children.map(item => {
    const { label, value, active, icon, hidden } = item
    return { label, value, active, icon, hidden }
  })
  const currentTab = titles.value.find(item => selected.value == item.value)
  const activeTab = titles.value.find(item => item.active)
  const nextTab = defaultSetting
    ? activeTab || currentTab
    : currentTab || activeTab
  select(nextTab || titles.value[0], defaultSetting)
}

const appendSubscriber = (handler) => {
  subscribers.push(handler)
}

const registerTab = (item, handler) => {
  children.push(item)
  appendSubscriber(handler)
  if (mounted) appendTabs(false)
}

const unregisterTab = (item, handler) => {
  const childIndex = children.indexOf(item)
  if (childIndex !== -1) children.splice(childIndex, 1)
  const subscriberIndex = subscribers.indexOf(handler)
  if (subscriberIndex !== -1) subscribers.splice(subscriberIndex, 1)
  if (mounted) appendTabs(false)
}

provide(AP_TABS_KEY, {
  prerender: computed(() => props.prerender),
  isSelected,
  appendTabs,
  registerTab,
  unregisterTab,
})

onMounted(() => {
  mounted = true
  appendTabs(true)
})

onBeforeUnmount(() => {
  mounted = false
})

defineExpose({ appendTabs, appendSubscriber, isSelected, select })
</script>

<style lang="postcss" scoped>
.tab-flex {
  @apply flex;
}
.tab-container {
    @apply overflow-x-scroll overflow-y-hidden;
    border-bottom: 1px solid #eaeaea;
    -ms-overflow-style: none;
    scrollbar-width: none;
}
.tab-container::-webkit-scrollbar {
    display: none;
}
.item-wrapper {
    @apply cursor-pointer;
    padding: 0 8pt;
    &:first-child {
        @apply pl-0;
    }
}
.tab-item {
    @apply relative flex items-center select-none text-gray-400 transition;
    padding: .6rem .2rem;
    font-size: 16px;
    line-height: 18px;
    margin-bottom: -1px;
    &:after {
        @apply absolute left-0 w-full transform scale-x-75 bg-transparent transition;
        content: '';
        bottom: -1px;
        height: 3px;
    }
    & .icon {
        width: 1rem;
        height: 1rem;
        margin-right: .3rem;
    }
    &:not(.active):hover {
        @apply text-gray-800;
    }
    &.active {
        @apply text-black;
        &:after {
            @apply bg-black scale-x-100;
        }
    }
}
.tab-item-label {
    @apply whitespace-nowrap;
}
.disabled {
    @apply cursor-not-allowed;
}

@media (prefers-color-scheme: dark) {
    .tab-container {
        border-bottom: 1px solid #333;
    }
    .tab-item {
        &:not(.active):hover {
            @apply text-gray-300;
        }
        &.active {
            @apply text-white;
        }
        &.active:after {
            @apply bg-white;
        }
    }
}
</style>
