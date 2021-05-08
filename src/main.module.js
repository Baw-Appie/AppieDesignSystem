import ApButton from './components/ApButton.vue'
import ApInput from './components/ApInput.vue'
import ApAlert from './components/ApAlert.vue'

const components = [
    ApButton,
    ApInput,
    ApAlert
]

export const Plugin = {
    install: function (Vue) {
        components.forEach(component => {
            Vue.component(component.name, component);
        });
    }
}

export default {
    Plugin,
    ApButton,
    ApInput,
    ApAlert
};