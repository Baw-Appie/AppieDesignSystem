import vClickOutside from "v-click-outside"

import ApButton from './components/ApButton.vue'
import ApInput from './components/ApInput.vue'
import ApAlert from './components/ApAlert.vue'
import ApSelect from './components/ApSelect.vue'

const components = [
    ApButton,
    ApInput,
    ApAlert,
    ApSelect
]

export const Plugin = {
    install: function (Vue) {
        Vue.use(vClickOutside)
        components.forEach(component => {
            Vue.component(component.name, component);
        });
    }
}

export default {
    Plugin,
    ApButton,
    ApInput,
    ApAlert,
    ApSelect
};