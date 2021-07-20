import Vue from 'vue'
import Dialog from './dialog'

const DialogComponent = Vue.extend(Dialog)

function open(propsData) {
    return new DialogComponent({
        el: document.createElement('div'),
        propsData
    })
}

const hooks = () => ({
    alert(content) {
        if(typeof content == "string") content = { message: content, canCancel: false }
        var instance = open(content)
        instance.$mount()
        window.document.body.appendChild(instance.$el)
    }
})

export default {
  install: vue => (vue.prototype.$dialog = hooks(vue)),
}