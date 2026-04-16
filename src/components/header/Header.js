import { ExcelComponent } from '@core/ExcelComponent'
import * as actions from '@/store/actions'
import { $ } from '@core/dom.js'
import { defaultTitle } from '@/constants'
import { storageName } from '@core/utils'
import { ActiveRoute } from '@core/routes/ActiveRoute'

export class Header extends ExcelComponent {
  static className = 'excel__header'

  constructor($root, options) {
    super($root, {
      name: 'Header',
      listeners: ['input', 'click'],
      subscribe: ['appTitle'],
      ...options,
    })
    this.inputValue = ''
  }

  init() {
    super.init()
  }

  onInput(event) {
    this.$dispatch(actions.changeTitle(event.target.value))
  }

  onClick(event) {
    const $target = $(event.target)
    if ($target.data.type === 'exit') {
      ActiveRoute.navigate('#dashboard')
    } else if ($target.data.type === 'delete') {
      const question = confirm('Вы действительно хотите удалить эту таблицу?')
      if (question) {
        localStorage.removeItem(storageName(ActiveRoute.param))
        ActiveRoute.navigate('#dashboard')
      }
    }
  }

  toHTML() {
    const title = this.store.getState().appTitle || defaultTitle
    return `
    <input type="text" class="input" value="${title}" />

    <div>

      <div class="button" data-type="delete">
        <i class="material-icons" data-type="delete">delete</i>
      </div>

      <div  class="button data-type="exit">
        <i class="material-icons" data-type="exit">exit_to_app</i>
      </div>

    </div>
        `
  }
}
