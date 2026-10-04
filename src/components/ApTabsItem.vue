<template lang="pug">
.tab-content(v-if="isActive")
  slot
</template>

<script setup>
import { inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { AP_TABS_KEY } from './tabs.js'

defineOptions({ name: 'ApTabsItem' })

const props = defineProps({
  label: [String, Number],
  value: [String, Number],
  active: Boolean,
  hidden: Boolean,
  icon: Object,
})

const group = inject(AP_TABS_KEY, null)
const isActive = ref(group?.prerender.value || false)
const inGroup = () => group !== null

const updateSubscription = () => {
  isActive.value = group?.isSelected(props.value) || false
}

onMounted(() => {
  if (!inGroup()) {
    console.error("Can't find ApTabs")
    return
  }
  updateSubscription()
  group.registerTab(props, updateSubscription)
})

onBeforeUnmount(() => {
  group?.unregisterTab(props, updateSubscription)
})

watch(
  () => [props.label, props.value, props.hidden, props.icon, props.active],
  () => group?.appendTabs(false),
)

defineExpose({ inGroup, updateSubscription })
</script>

<style lang="postcss" scoped>
.tab-content {
  padding-top: .10rem;
}
</style>
