<template lang="pug">
div
	.tableWrapper
		table.table
			thead
				slot(name="header")
			tbody.tbody(:class="{'condensed': condensed}")
				slot(name="body" :data="getPaginatedData")
	.tableButtons(v-if="!(pageCount == 0 || pageCount == 1)")
		ap-button.tableButton(@click='prevPage') {{ prevText }}
		ap-button.tableButton(type="dismiss" @click="pageNum = 0") {{ pageNum + 1 }} / {{ pageCount }}
		ap-button.tableButton(@click='nextPage') {{ nextText }}
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { projectDefault } from '../config.js'

defineOptions({ name: 'ApTable' })

const props = defineProps({
  condensed: {
    type: Boolean,
    required: false,
    default: false
  },
  page: {
    type: Number,
    required: false,
    default: 0
  },
  listArray: {
    type: Array,
    required: false,
  },
  pageSize: {
    type: Number,
    required: false,
    default: 10
  },
  prevText: {
    type: String,
    default: () => projectDefault('table', 'prevText')
  },
  nextText: {
    type: String,
    default: () => projectDefault('table', 'nextText')
  },
		
  listLength: {
    type: Number,
    required: false
  },
  paginatedData: {
    type: Array,
    required: false
  }
})

const emit = defineEmits(['update:page'])
const pageNum = ref(0)

const pageCount = computed(() => {
  const listLen = props.listLength || props.listArray?.length || 0
  const listSize = props.pageSize
  let page = Math.floor(listLen / listSize)
  if (listLen % listSize > 0) page += 1
  return page
})

const getPaginatedData = computed(() => {
  if (props.paginatedData) return props.paginatedData
  if (!props.listArray) return []
  const start = pageNum.value * props.pageSize
  const end = start + props.pageSize
  return props.listArray.slice(start, end)
})

// Clamp the page number to the range 0 ~ (pageCount - 1).
// When there is no data yet or it is empty (pageCount 0), no upper bound is applied,
// so the page is not reset to 0 while listLength is briefly empty during server-side pagination loading.
const clampPage = (value) => {
  const page = Math.max(Number.isFinite(value) ? Math.floor(value) : 0, 0)
  if (pageCount.value === 0) return page
  return Math.min(page, pageCount.value - 1)
}

const nextPage = () => {
  if (pageNum.value >= pageCount.value - 1) return
  pageNum.value += 1
}

const prevPage = () => {
  if (pageNum.value === 0) return
  pageNum.value -= 1
}

watch(() => props.page, (newValue) => {
  pageNum.value = clampPage(newValue)
}, { immediate: true })

watch(pageCount, () => {
  const page = clampPage(pageNum.value)
  if (page !== pageNum.value) pageNum.value = page
})

watch(pageNum, (newValue) => {
  emit('update:page', newValue)
})

defineExpose({ nextPage, prevPage })
</script>

<style lang="postcss" scoped>
.table {
	@apply table-auto w-full rounded-lg divide-y divide-zinc-300 dark:divide-zinc-800;
}
.tableWrapper {
	@apply overflow-x-auto overflow-y-hidden;
}
.tbody {
	@apply divide-y divide-zinc-200 dark:divide-zinc-900;
}
.tableButtons {
	@apply flex justify-end mt-5 -ml-1;
}
.tableButton {
	@apply mx-1;
}

.tbody.condensed:deep(td) {
	@apply py-2;
}
.tbody:deep(td.primary) {
	@apply font-semibold text-zinc-900 dark:text-white;
}

:deep(*) {
	tr, td, th {
		@apply whitespace-nowrap;
	}

	th {
		@apply px-3 py-3 text-left text-base font-bold text-black dark:text-white;
	}

	td {
		@apply whitespace-nowrap px-3 py-4 text-sm;
		@apply tracking-tighter;
		word-spacing: .1px;
	}
}
</style>
