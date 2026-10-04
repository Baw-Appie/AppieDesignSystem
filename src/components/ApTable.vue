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
  const listLen = props.listLength || props.listArray?.length
  const listSize = props.pageSize
  let page = Math.floor(listLen / listSize)
  if (listLen % listSize > 0) page += 1
  return page
})

const getPaginatedData = computed(() => {
  if (props.paginatedData) return props.paginatedData
  const start = pageNum.value * props.pageSize
  const end = start + props.pageSize
  return props.listArray.slice(start, end)
})

const nextPage = () => {
  if (pageNum.value >= pageCount.value - 1) return
  pageNum.value += 1
}

const prevPage = () => {
  if (pageNum.value === 0) return
  pageNum.value -= 1
}

watch(() => props.page, (newValue) => {
  pageNum.value = newValue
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
