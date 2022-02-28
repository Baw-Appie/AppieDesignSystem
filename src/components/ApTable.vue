<template lang="pug">
div
	.tableWrapper
		table.table
			thead
				slot(name="header")
			tbody
				slot(name="body" :data="getPaginatedData")
	.tableButtons(v-if="!(pageCount == 0 || pageCount == 1)")
		ap-button.tableButton(class="hover:border-black" @click='prevPage') {{ prevText }}
		ap-button.tableButton(type="dismiss" @click="pageNum = 0") {{ pageNum + 1 }} / {{ pageCount }}
		ap-button.tableButton(class="hover:border-black" @click='nextPage') {{ nextText }}
</template>

<script>
export default {
	name: 'ApTable',
	data () {
		return {
			pageNum: 0
		}
	},
	props: {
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
			default: "Prev"
		},
		nextText: {
			type: String,
			default: "Next"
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
	@apply border-collapse table-auto w-full text-center rounded-lg border-separate border-gray-200;
	border-spacing: 0;
}
.tableWrapper {
	@apply overflow-x-auto overflow-y-hidden;
}
.tableButtons {
	@apply flex justify-end mt-5 -ml-1;
}
.tableButton {
	@apply mx-1;
}

:deep(*) {
	tr, td, th {
		@apply whitespace-nowrap;
	}

	td {
		@apply px-4 py-2 border text-sm font-light tracking-tighter border-gray-200;
		word-spacing: .1px;
	}

	th {
		@apply px-4 py-2 border font-semibold border-gray-200;
	}
	th:first-of-type {
		border-top-left-radius: 5px;
	}
	th:last-of-type {
		border-top-right-radius: 5px;
	}
	tr:last-of-type td:first-of-type {
		border-bottom-left-radius: 5px;
	}
	tr:last-of-type td:last-of-type {
		border-bottom-right-radius: 5px;
	}

	th {
		@apply bg-gray-100;
	}
	@media (prefers-color-scheme: dark) {
		table, td, th {
			@apply border-gray-900;
		}
		th {
			@apply bg-gray-900;
		}
	}
}

tr, td, th {
	@apply whitespace-nowrap;
}

td {
	@apply px-4 py-2 border text-sm font-light tracking-tighter border-gray-200;
	word-spacing: .1px;
}

th {
	@apply px-4 py-2 border font-semibold border-gray-200;
}
th:first-of-type {
	border-top-left-radius: 5px;
}
th:last-of-type {
	border-top-right-radius: 5px;
}
tr:last-of-type td:first-of-type {
	border-bottom-left-radius: 5px;
}
tr:last-of-type td:last-of-type {
	border-bottom-right-radius: 5px;
}

th {
	@apply bg-gray-100;
}
@media (prefers-color-scheme: dark) {
	table, td, th {
		@apply border-gray-900;
	}
	th {
		@apply bg-gray-900;
	}
}
</style>
