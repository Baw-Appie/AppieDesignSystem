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

<script>
import { projectDefault } from '../config.js'

export default {
	name: 'ApTable',
	data () {
		return {
			pageNum: 0
		}
	},
	props: {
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
	},
	watch: {
		page(newValue) {
			this.pageNum = newValue
		},
		pageNum(newValue) {
			this.$emit('update:page', newValue)
		}
	},
	methods: {
		nextPage () {
			if(this.pageNum >= this.pageCount - 1) return
			this.pageNum += 1
		},
		prevPage () {
			if(this.pageNum === 0) return
			this.pageNum -= 1
		}
	},
	computed: {
		pageCount () {
			let listLen = this.listLength || this.listArray?.length
			let listSize = this.pageSize
			let page = Math.floor(listLen / listSize)
			if (listLen % listSize > 0) page += 1
			return page
		},
		getPaginatedData () {
			if(this.paginatedData) return this.paginatedData
			const start = this.pageNum * this.pageSize
			const end = start + this.pageSize
			return this.listArray.slice(start, end)
		}
	}
}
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
