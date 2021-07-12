<template lang="pug">
  .div
    table.tableWrapper.overflow-x-scroll.overflow-y-hidden
      thead
        slot(name="header")
      tbody
        slot(name="body" :data="paginatedData")
    .flex.justify-end.mt-5(v-if="!(pageCount == 0 || pageCount == 1)")
      .cell
        ap-button.inline.gray.mr-3(class="hover:border-black" @click='prevPage') {{ prevText }}
        ap-button.inline.gray.mr-3(type="dismiss" @click="pageNum = 0") {{ pageNum + 1 }} / {{ pageCount }}
        ap-button.inline.gray(class="hover:border-black" @click='nextPage') {{ nextText }}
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
    listArray: {
      type: Array,
      required: true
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
    }
  },
  methods: {
    nextPage () {
      if(this.pageNum >= this.pageCount - 1) return
      this.pageNum += 1;
    },
    prevPage () {
      if(this.pageNum === 0) return
      this.pageNum -= 1;
    }
  },
  computed: {
    pageCount () {
      let listLeng = this.listArray.length
      let listSize = this.pageSize
      let page = Math.floor(listLeng / listSize)
      if (listLeng % listSize > 0) page += 1
      return page
    },
    paginatedData () {
      const start = this.pageNum * this.pageSize
      const end = start + this.pageSize
      return this.listArray.slice(start, end)
    }
  }
}
</script>

<style lang="postcss" scoped>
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

table {
    @apply table-auto w-full text-center rounded-lg border-separate border-gray-200;
    border-spacing: 0;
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
    @apply bg-gray-200;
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
