import { $ } from '@core/dom.js'
import { ActiveRoute } from './ActiveRoute'
import { DashboardPage } from '../../components/pages/DashboardPage'

export class Router {
  constructor(selector, routes) {
    if (!selector) {
      throw new Error('Selector is not provided in Router')
    }

    this.$placeholder = $(selector)
    this.routes = routes
    this.page = null
    this.changePageHandler = this.changePageHandler.bind(this)

    this.init()
  }

  init() {
    window.addEventListener('hashchange', this.changePageHandler)
    this.changePageHandler()
  }

  changePageHandler() {
    if (this.page) {
      this.page.destroy()
    }
    const Page = this.routes[ActiveRoute.path]
      ? this.routes[ActiveRoute.path]
      : DashboardPage
    this.page = new Page(ActiveRoute.param)
    this.$placeholder.clear()
    this.$placeholder.append(this.page.getRoot())
    this.page.afterRender()
  }

  destroy() {
    window.removeEventListener('hashchange', this.changePageHandler)
  }
}
