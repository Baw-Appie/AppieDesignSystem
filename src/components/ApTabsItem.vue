<template lang="pug">
.tab-content(v-if="isActive")
  slot
</template>

<script>
export default {
  name: 'ApTabsItem',
  props: {
    label: [String, Number],
    value: [String, Number],
    active: Boolean,
    hidden: Boolean,
    icon: Object,
  },
  data () {
    return {
      isActive: this.$parent.prerender,
    }
  },
  mounted() {
    if (!this.inGroup()) return console.error(`Can't find ApTabs`)
    this.updateSubscription()
    this._group.appendSubscriber(this.updateSubscription.bind(this))
    this._group.children.push(this)
  },
  watch: {
    title() {
      this._group.appendTabs(false)
    },
    value() {
      this._group.appendTabs(false)
    },
    hidden() {
      this._group.appendTabs(false)
    },
  },
  methods: {
    inGroup() {
      let parent = this.$parent
      while (parent) {
        if (parent.$options.name === 'ApTabs') {
          this._group = parent
          return true
        }
        parent = parent.$parent
      }
      return false
    },
    updateSubscription() {
      this.isActive = this._group.isSelected(this.value)
    },
  },
}
</script>

<style lang="postcss" scoped>
.tab-content {
  padding-top: .10rem;
}
</style>
