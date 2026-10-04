<template lang="pug">
.mainBlock(v-click-outside='clickedOutside' @keydown='handleKeydown' tabindex='0' :style="adsThemeStyle")
    ap-input(inputType="custom" @click.native='showOptions = !showOptions' :class="showOptions ? 'focus' : ''")
      .flex-center.pr-6
        template(v-if="icon && !hideIconTemp")
          img.iconStyle(:src="icon+modelValue+'.svg'" :class="iconReverse ? 'iconReverse' : ''" @error="iconError")
        span.truncate {{ modelValue && modelValue != "" && options[modelValue] ? options[modelValue] : placeholder }}
    .downIcon(:class="showOptions ? 'rotate' : ''")
      svg(aria-hidden='true' focusable='false' role='img' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512')
        path(fill='currentColor' d='M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z')
    Transition(name="popup-fade-in")
      .popup(v-show='showOptions' style="top: 110%; z-index: 5000;")
        ap-input.mb-2(v-if="searchable" ref="searchInput" v-model="searchQuery" :placeholder="searchPlaceholder" autocomplete="off")
        .itemList(style="max-height: 15rem; overflow-y: scroll;")
          .itemStyle(v-for='(key, index) in optionKeys' :key='key' @click='handleClick(key)' :class="{ 'focused': index === focusedOptionIndex }")
            .flex-center
              template(v-if="icon")
                img.iconStyle(:src="icon+key+'.svg'" :class="iconReverse ? 'iconReverse' : ''" @error="iconErrorIndex")
              span.truncate {{ options[key] || "&nbsp;" }}
          .px-3.py-2.text-sm.text-gray-500(v-if="!optionKeys.length") {{ noSearchResultText }}
</template>

<script>
import { primaryThemeMixin, projectDefault } from '../config.js'

export default {
    name: "ApSelect",
    mixins: [primaryThemeMixin],
    model: {
      prop: 'modelValue',
      event: 'update:modelValue',
    },
    props: {
      modelValue: {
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
        default: () => projectDefault('select', 'placeholder'),
      },
      searchable: {
        type: Boolean,
        default: false,
      },
      searchPlaceholder: {
        type: String,
        default: () => projectDefault('select', 'searchPlaceholder'),
      },
      noSearchResultText: {
        type: String,
        default: () => projectDefault('select', 'noSearchResultText'),
      },
      icon: {
        type: String,
        required: false,
      },
      iconReverse: {
        type: Boolean,
        required: false, 
        default: false
      },
      value: {

      }
    },

  data() {
    return {
      showOptions: false,
      searchQuery: '',
      hideIconTemp: false,
      focusedOptionIndex: -1
    };
  },

  mounted () {
    if(this.value) this.$emit("update:modelValue", this.value)
  },

  computed: {
    optionKeys() {
      const keys = Object.keys(this.options);
      const query = this.searchQuery.trim().toLowerCase();
      return this.searchable && query
        ? keys.filter(key => String(this.options[key] ?? '').toLowerCase().includes(query))
        : keys;
    }
  },

  watch: {
    showOptions(isOpen) {
      if (!isOpen) this.searchQuery = '';
      else if (this.searchable) this.$nextTick(() => this.$refs.searchInput?.focus());
    },
    optionKeys(keys) {
      this.focusedOptionIndex = this.showOptions && keys.length ? 0 : -1;
    }
  },

  methods: {
    reset() {
      this.$emit("update:modelValue", "")
    },

    handleClick(item) {
      this.$emit("update:modelValue", item)
      this.$emit("chosen", item)
      this.showOptions = !this.showOptions
      this.hideIconTemp = false
      this.focusedOptionIndex = -1
      if (this.searchable) this.$el.focus()
    },

    clickedOutside() {
      this.showOptions = false
      this.focusedOptionIndex = -1
    },

    iconError () {
      this.hideIconTemp = true
    },
    iconErrorIndex(event) {
      // 1x1 transparent GIF
      event.target.src = "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";
    },

    handleKeydown(event) {
      if (event.isComposing || event.keyCode === 229 || (event.key === ' ' && event.target.tagName === 'INPUT')) return;
      const optionKeys = this.optionKeys;
      
      if (!this.showOptions && (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown')) {
        event.preventDefault();
        this.showOptions = true;
        this.focusedOptionIndex = optionKeys.length ? 0 : -1;
        return;
      }

      if (!this.showOptions) return;

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          this.focusedOptionIndex = optionKeys.length ? (this.focusedOptionIndex + 1) % optionKeys.length : -1;
          break;
        case 'ArrowUp':
          event.preventDefault();
          this.focusedOptionIndex = this.focusedOptionIndex <= 0 ? optionKeys.length - 1 : this.focusedOptionIndex - 1;
          break;
        case 'Enter':
        case ' ':
          event.preventDefault();
          if (this.focusedOptionIndex >= 0 && this.focusedOptionIndex < optionKeys.length) {
            const selectedKey = optionKeys[this.focusedOptionIndex];
            this.handleClick(selectedKey);
          }
          break;
        case 'Escape':
          event.preventDefault();
          this.showOptions = false;
          this.focusedOptionIndex = -1;
          if (this.searchable) this.$el.focus();
          break;
      }
    }
  },
};
</script>

<style lang="postcss" scoped>
.mainBlock {
  @apply relative min-w-0 select-none;
}
.mainBlock:focus {
  @apply outline-none;
}
.flex-center {
  @apply flex items-center;
}
.downIcon {
  @apply absolute right-3 transform w-3 h-3 top-1/2 -translate-y-1/2;
  @apply transition-transform duration-200 ease-in-out;
}
.downIcon.rotate {
  @apply rotate-180;
}
.popup {
  @apply absolute shadow-2xl rounded-lg w-full p-2 bg-white;
  @supports (backdrop-filter: blur(24px)) {
    --tw-bg-opacity: 0.5;
    backdrop-filter: blur(24px);
  }
}
.itemStyle {
  @apply px-3 py-2 cursor-pointer rounded-lg text-sm transition hover:bg-gray-400 hover:bg-opacity-30;
}
.itemStyle.focused {
  @apply bg-ap-primary-blue-500 bg-opacity-20 text-ap-primary-blue-700;
}
.iconStyle {
  @apply w-5 h-5 mr-2 shrink-0;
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

@media (prefers-color-scheme: dark) {    
  .itemStyle {
    @apply hover:bg-black hover:bg-opacity-30 !important;
  }
  
  .itemStyle.focused {
    @apply bg-ap-primary-blue-600 bg-opacity-30 text-ap-primary-blue-300;
  }

  .popup {
    @apply bg-gray-800;
    @supports (backdrop-filter: blur(24px)) {
      --tw-bg-opacity: 0.5;
      backdrop-filter: blur(24px);
    }
  }
}

.popup-fade-in-enter-active,
.popup-fade-in-leave-active {
  transition: opacity 0.15s ease;
}

.popup-fade-in-enter-from,
.popup-fade-in-leave-to {
  opacity: 0;
  scale: 0.95;
}

.popup-fade-in-enter-to,
.popup-fade-in-leave-from {
  opacity: 1;
  scale: 1;
}

.popup-fade-in-enter-active {
  transition: all 0.15s ease;
}

.popup-fade-in-leave-active {
  transition: all 0.15s ease;
}

.popup-fade-in-enter-from {
  transform: translateY(-10px);
}

.popup-fade-in-leave-to {
  transform: translateY(-10px);
}
</style>
