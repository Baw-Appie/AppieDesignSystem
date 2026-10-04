import "./main.module.css";
import { inject } from "vue";
import vClickOutside from "v-click-outside"
import { ADS_CONFIG_KEY, createADSConfig } from './config.js'

import ApButton from './components/ApButton.vue'
import ApBigButton from './components/ApBigButton.vue'
import ApInput from './components/ApInput.vue'
import ApAlert from './components/ApAlert.vue'
import ApSelect from './components/ApSelect.vue'
import ApTabsItem from './components/ApTabsItem.vue'
import ApTabs from './components/ApTabs.vue'
import ApTable from './components/ApTable.vue'
import ApToast from './components/ApToast/toast.vue'
import ApToastService, { useToast } from './components/ApToast/ToastService'
import ApModal from './components/ApModal.vue'
import ApPopover from './components/ApPopover.vue'
import ApDialog from './components/ApDialog/dialog.vue'
import ApDialogService from './components/ApDialog/DialogService'
import ApContextMenuService from './components/ApContextMenu/ContextMenuService'
import ApSkeleton from './components/ApSkeleton.vue'
import ApDatePicker from './components/ApDatePicker.vue'

const components = [
  ApButton,
  ApBigButton,
  ApInput,
  ApAlert,
  ApSelect,
  ApTabsItem,
  ApTabs,
  ApTable,
  ApToast,
  ApModal,
  ApPopover,
  ApDialog,
  ApSkeleton,
  ApDatePicker,
]

export default {
  install: function (app, options = {}) {
    app.provide(ADS_CONFIG_KEY, createADSConfig(options))
    const { bind, unbind } = vClickOutside.directive

    app.directive('click-outside', {
      mounted(el, bindling) {
        bind(el, { value: bindling.value })
      },
      beforeUnmount(el) {
        unbind(el);
      },
    })
    
    app.use(ApToastService)
    app.use(ApDialogService)
    app.use(ApContextMenuService)
    components.forEach(component => {
      app.component(component.name, component);
    });

    app.provide('__ADS_CURRENT_APP__', app)
  }
}

export function _useADSCurrentApp() {
  return inject('__ADS_CURRENT_APP__')
}

export { useDialog } from './components/ApDialog/DialogService.js'
export { useToast } from './components/ApToast/ToastService.js'
