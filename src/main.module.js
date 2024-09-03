import "./main.module.css";
import vClickOutside from "v-click-outside"

import ApButton from './components/ApButton.vue'
import ApBigButton from './components/ApBigButton.vue'
import ApInput from './components/ApInput.vue'
import ApAlert from './components/ApAlert.vue'
import ApSelect from './components/ApSelect.vue'
import ApTabsItem from './components/ApTabsItem.vue'
import ApTabs from './components/ApTabs.vue'
import ApTable from './components/ApTable.vue'
import ApToast from './components/ApToast/toast.vue'
import ApToastService from './components/ApToast/ToastService'
import ApModal from './components/ApModal.vue'
import ApPopover from './components/ApPopover.vue'
import ApDialog from './components/ApDialog/dialog.vue'
import ApDialogService from './components/ApDialog/DialogService'
import ApContextMenuService from './components/ApContextMenu/ContextMenuService'
import ApSkeleton from './components/ApSkeleton.vue'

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
]

export default {
  install: function (Vue) {
    const { bind, unbind } = vClickOutside.directive

    Vue.directive('click-outside', {
      mounted(el, bindling) {
        bind(el, { value: bindling.value })
      },
      beforeUnmount(el) {
        unbind(el);
      },
    })
    
    Vue.use(ApToastService)
    Vue.use(ApDialogService)
    Vue.use(ApContextMenuService)
    components.forEach(component => {
      Vue.component(component.name, component);
    });
  }
}