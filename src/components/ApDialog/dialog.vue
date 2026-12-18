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
        ap-select(v-if="form.inputType == 'select'" :placeholder="selectPlaceholder(form)" v-model="formData[form.id]" :options="form.options" :items="form.items")
        ap-input(v-else :inputType="form.inputType || 'text'" :type="form.type || 'default'" :placeholder="form.placeholder || ''" v-model="formData[form.id]")
  template(#footer)
    .button-flex
      .button-margin(v-if="canCancel")
        ap-button(type="dismiss" @click="cancel()" auto) {{ dismissText }}
      .button-margin(v-if="canConfirm")
        ap-button(:type="confirmButtonType" @click="confirm()" ref="confirmButton") {{ confirmText }}
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import filterXSS from "xss"
import { projectDefault, useADSConfig } from '../../config.js'

defineOptions({ name: 'ApDialog' })

const props = defineProps({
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
})

const emit = defineEmits(['update:active', 'closed'])
const adsConfig = useADSConfig()
const active = ref(false)
const formData = reactive({})
const confirmButton = ref(null)
const filteredMessage = computed(() => filterXSS(props.message))

const selectPlaceholder = (form) => {
  const configured = adsConfig.defaultOverrides.select.placeholder
  if (form.placeholder !== undefined) return form.placeholder
  return configured === undefined ? '' : configured
}

const dismiss = () => {
  emit('update:active', false)
  active.value = false
  // Emit closed after the close animation finishes. DialogService receives it and unmounts with render(null, el).
  setTimeout(() => {
    emit('closed')
  }, 150)
}

const cancel = () => {
  props.onCancel()
  dismiss()
  if (props.formDataBus) props.formDataBus(null)
}

const confirm = () => {
  props.onConfirm()
  dismiss()
  if (props.formDataBus) props.formDataBus(formData)
}

onMounted(() => {
  active.value = true
  confirmButton.value?.focus()
  nextTick(() => {
    for (const form of props.forms) {
      const value = form.inputType == 'checkbox' ? form.value || false : form.value || ''
      formData[form.id] = value
    }
  })
})

defineExpose({ selectPlaceholder, dismiss, cancel, confirm })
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
