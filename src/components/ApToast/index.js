import toast from './toast'
import service from './service'

toast.install = vue => {
  vue.component(toast.name, toast)
  vue.use(service)
}

export default toast