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

<script>
import { isVue3 } from 'vue-demi'

export default {
  name: 'ApTabs',
  data: () => ({
    titles: [],
    selected: '',
    subscribers: [],
  }),
  props: {
    disabled: Boolean,
  },
  mounted() {
    this.appendTabs(true)
  },
  methods: {
    appendTabs(defaultSetting) {
      this.titles = []
      if(isVue3) {
        let tabsComponents = this.$slots.default().filter(item => item.type.name === 'ApTabsItem').concat(this.$slots.default().filter(item => item.type?.name != 'ApTabsItem' ).map(v => v.children).flat().filter(item => item.type.name === 'ApTabsItem'))
        this.titles = tabsComponents.map(item => {
            const { label, value, active, icon, hidden } = item.props
            return { label, value, active, icon, hidden }
        })
      } else {
        this.titles = this.$children
            .filter(item => item.$options.name === 'ApTabsItem')
            .map(item => {
                const { label, value, active, icon, hidden } = item
                return { label, value, active, icon, hidden }
            })
      }
      const activeTab = this.titles.find(item => this.selected == item.value)
      if (activeTab) {
        this.select(activeTab, defaultSetting)
        return
      }
      this.select(this.titles[0], defaultSetting)
    },
    appendSubscriber(handler) {
      this.subscribers.push(handler)
    },
    isSelected(value) {
      return value === this.selected
    },
    select(item, defaultSetting = false) {
      if (this.disabled && !defaultSetting) return
      const { value, label } = item
      if (!defaultSetting && this.selected !== item.value) {
        this.$emit('label-selected', { label, value })
      }
      this.selected = item.value
      this.subscribers.forEach(func => {
        if (typeof func !== 'function') return
        func()
      })
    },
  },
}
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
        width: .14rem;
        height: .14rem;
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