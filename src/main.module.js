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

const components = [
    ApButton,
    ApBigButton,
    ApInput,
    ApAlert,
    ApSelect,
    ApTabsItem,
    ApTabs,
    ApTable,
    ApToast
]

export const Plugin = {
    install: function (Vue) {
        Vue.use(vClickOutside)
        Vue.use(ApToastService)
        components.forEach(component => {
            Vue.component(component.name, component);
        });
    }
}

export default {
    Plugin,
    ApButton,
    ApBigButton,
    ApInput,
    ApAlert,
    ApSelect,
    ApTabsItem,
    ApTabs,
    ApTable,
    ApToast
};