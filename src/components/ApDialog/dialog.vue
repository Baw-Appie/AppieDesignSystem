<template lang="pug">
ap-modal(v-show="active")
  template(#header)
    h3.title {{ title }}
  template(#body)
    div(v-html="message")
  template(#footer)
    .button-flex
      div(style="margin: .25rem;" v-if="canCancel")
        ap-button(type="dismiss" @click="close()" auto) {{ dismissText }}
      div(style="margin: .25rem;")
        ap-button(@click="confirm()" ref="confirmButton") {{ confirmText }}
</template>

<script>
import { isVue3 } from 'vue-demi'

export default {
  name: "ApDialog",
  data () {
    return {
      active: false
    }
  },
  mounted () {
    this.active = true
    this.$nextTick(() => {
      if(isVue3) console.log(this.$refs.confirmButton)
      else this.$refs.confirmButton.$el.focus()  
    })
  },
  props: {
    title: String,
    message: String,
    dismissText: {
      type: String,
      default: "Dismiss"
    },
    confirmText: {
      type: String,
      default: "Confirm"
    },
    onClose: {
      type: Function,
      default: () => {}
    },
    onConfirm: {
      type: Function,
      default: () => {}
    },
    canCancel: {
      type: Boolean,
      default: true
    },
    el: {
      type: Object,
    }
  },
  methods: {
    dismiss () {
      this.$emit('update:active', false)
      this.active = false
      setTimeout(() => {
        if(isVue3) {
          this.el.remove()
        } else {
          this.$destroy()
          this.$el.remove()
        }
      }, 150)
    },
    close () {
      this.onClose()
      this.dismiss()
    },
    confirm () {
      this.onConfirm()
      this.dismiss()
    }
  }
}
</script>

<style lang="postcss" scoped>
.title {
  @apply text-2xl font-bold
}
.button-flex {
  @apply flex justify-end;
}
.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, .5);
  display: table;
  transition: opacity .3s ease;
}

.modal-wrapper {
  display: table-cell;
  vertical-align: middle;
}

.modal-container {
  width: 30rem;
  max-width: 90vw;
  margin: 0px auto;
  padding: 20px 25px;
  border-radius: 15px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, .33);
  transition: all .3s ease;
  box-sizing: border-box;
  background-color: white;
}

.modal-body {
  margin: 20px 0;
}

.modal-enter {
  opacity: 0;
}

.modal-leave-active {
  opacity: 0;
}

.modal-enter .modal-container,
.modal-leave-active .modal-container {
  -webkit-transform: scale(1.1);
  transform: scale(1.1);
}

.modal-enter-active,
.modal-leave-active {
    transition: opacity .3s ease;
    .animation-content,
    .animation-content {
        transition: transform .3s ease;
    }
}
.modal-enter,
.modal-leave-active {
    opacity: 0;
    .animation-content,
    .animation-content {
        transform: scale(1.05);
    }
}

@media (prefers-color-scheme: dark) {
  .modal-container {
    background-color: rgba(7, 9, 15, var(--tw-bg-opacity))
  }
}
</style>
