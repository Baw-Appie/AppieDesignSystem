<template lang="pug">
ap-modal(v-show="active")
  template(#header)
    h3.title {{ title }}
  template(#body)
    .inputContainer(v-html="filteredMessage")
    .inputContainer(v-for="form in forms")
      template(v-if="form.inputType == 'checkbox'")
        .flex
          ap-input.mr-2(inputType="checkbox" :type="form.type || 'default'" v-model="formData[form.id]")
          span {{ form.label }}
      template(v-else)
        p.form-label {{ form.label }}
        ap-select(v-if="form.inputType == 'select'" :placeholder="selectPlaceholder(form)" v-model="formData[form.id]" :options="form.options")
        ap-input(v-else :inputType="form.inputType || 'text'" :type="form.type || 'default'" :placeholder="form.placeholder || ''" v-model="formData[form.id]")
  template(#footer)
    .button-flex
      .button-margin(v-if="canCancel")
        ap-button(type="dismiss" @click="cancel()" auto) {{ dismissText }}
      .button-margin(v-if="canConfirm")
        ap-button(:type="confirmButtonType" @click="confirm()" ref="confirmButton") {{ confirmText }}
</template>

<script>
import filterXSS from "xss"
import { primaryThemeMixin, projectDefault } from '../../config.js'

export default {
  name: "ApDialog",
  mixins: [primaryThemeMixin],
  data () {
    return {
      active: false,
      formData: {}
    }
  },
  mounted () {
    this.active = true
    if(this.$refs.confirmButton) this.$refs.confirmButton.focus()
    this.$nextTick(() => {
      for(const form of this.forms) {
        const value = form.inputType == "checkbox" ? form.value || false : form.value || ""
        this.formData[form.id] = value
      }
    })
  },
  computed: {
    filteredMessage () {
      return filterXSS(this.message)
    }
  },
  props: {
    title: String,
    message: String,
    dismissText: {
      type: String,
      default: () => projectDefault('dialog', 'dismissText')
    },
    confirmText: {
      type: String,
      default: () => projectDefault('dialog', 'confirmText')
    },
    onCancel: {
      type: Function,
      default: () => {}
    },
    onConfirm: {
      type: Function,
      default: () => {}
    },
    canCancel: {
      type: Boolean,
      default: () => projectDefault('dialog', 'canCancel')
    },
    canConfirm: {
      type: Boolean,
      default: () => projectDefault('dialog', 'canConfirm')
    },
    confirmButtonType: {
      type: String,
      default: () => projectDefault('dialog', 'confirmButtonType')
    },
    forms: {
      default: () => ([])
    },
    formDataBus: {
      type: Function,
      default: () => {}
    },
    el: {
      type: Object,
    }
  },
  methods: {
    selectPlaceholder(form) {
      const configured = this.adsConfig.defaultOverrides.select.placeholder
      if (form.placeholder !== undefined) return form.placeholder
      return configured === undefined ? '' : configured
    },
    dismiss () {
      this.$emit('update:active', false)
      this.active = false
      setTimeout(() => {
        this.el?.remove()
      }, 150)
    },
    cancel () {
      this.onCancel()
      this.dismiss()
      if(this.formDataBus) this.formDataBus(null)
    },
    confirm () {
      this.onConfirm()
      this.dismiss()
      if(this.formDataBus) this.formDataBus(this.formData)
    }
  }
}
</script>

<style lang="postcss" scoped>
.form-label {
  @apply text-sm mb-1 text-gray-700
}
@media (prefers-color-scheme: dark) {
  .form-label {
    @apply text-gray-300
  }
}
.button-margin {
  margin: .25rem;
}
.title {
  @apply text-2xl font-bold
}
.button-flex {
  @apply flex justify-end;
}

.inputContainer {
  margin-top: 10px;
}
</style>
