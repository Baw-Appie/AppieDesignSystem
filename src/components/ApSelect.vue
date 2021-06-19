<template lang="pug">
  .mainBlock(v-click-outside='clickedOutside')

    .input(@click='showOptions = !showOptions' :class="showOptions ? 'focus' : ''")
      .flex-center
        template(v-if="icon && !hideIconTemp")
          img.iconStyle(:src="icon+value+'.svg'" :class="iconReverse ? 'iconReverse' : ''" @error="iconError")
        | {{ value && value != "" && options[value] ? options[value] : placeholder }}
    .downIcon
      svg(aria-hidden='true' focusable='false' role='img' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512')
        path(fill='currentColor' d='M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z')

    .popup(v-show='showOptions' style="top: 110%; z-index: 5000;")
      .itemList(style="max-height: 15rem; overflow-y: scroll;")
        .itemStyle(v-for='(item, index) in options' :key='index' @click='handleClick(index)')
          .flex-center
            template(v-if="icon")
              img.iconStyle(:src="icon+index+'.svg'" :class="iconReverse ? 'iconReverse' : ''")
            | {{ item || "&nbsp;" }}
</template>

<script>
export default {
    name: "ApSelect",
    props: {
        value: {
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
            default: "선택해주세요."
        },
        icon: {
            type: String,
            required: false,
        },
        iconReverse: {
            type: Boolean,
            required: false, 
            default: false
        }
    },

  data() {
    return {
        showOptions: false,
        hideIconTemp: false
    };
  },

  methods: {
    reset() {
        this.$emit("input", "")
    },

    handleClick(item) {
        this.$emit("input", item)
        this.$emit("chosen", item)
        this.showOptions = !this.showOptions
        this.hideIconTemp = false
    },

    clickedOutside() {
        this.showOptions = false
    },

    iconError () {
        this.hideIconTemp = true
    }
  },
};
</script>

<style lang="postcss" scoped>
.mainBlock {
    @apply relative select-none;
}
.flex-center {
    @apply flex items-center;
}
.downIcon {
    @apply absolute right-3 transform w-3 h-3 top-1/2 -translate-y-1/2;
}
.popup {
    @apply absolute shadow-2xl rounded-lg w-full p-2 bg-white;
    @supports (backdrop-filter: blur(24px)) {
      backdrop-filter: blur(24px);
      --tw-bg-opacity: 0.5;
    }
}
.itemStyle {
    @apply px-3 py-2 cursor-pointer rounded-lg text-sm transition hover:bg-gray-400;
}
.iconStyle {
    @apply w-5 h-5 mr-2;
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

.input {
    @apply w-full text-sm text-black placeholder-gray-500 border border-gray-200 rounded-md py-2 pl-2 transition duration-200 relative;
    &.focus {
        @apply border-light-blue-500 ring-light-blue-500 ring-1 outline-none;
    }
    @apply cursor-pointer;
}

@media (prefers-color-scheme: dark) {
    .input {
        @apply text-gray-200 border-none;
        --tw-bg-opacity: 1;
        background-color: rgba(24, 33, 54, var(--tw-bg-opacity));
        &.focus {
            @apply border ring-2;
        }
    }
    
    .itemStyle {
      @apply hover:bg-black !important;
    }

    .popup {
      @apply bg-gray-800;
      @supports (backdrop-filter: blur(24px)) {
        backdrop-filter: blur(24px);
        --tw-bg-opacity: 0.5;
      }
    }
}
</style>
