import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import './nprogress-custom.css' // We will create this custom CSS file next

// Configure NProgress
NProgress.configure({
  showSpinner: false, // We don't want the default spinner
  easing: 'ease',
  speed: 500,
})

export default NProgress
