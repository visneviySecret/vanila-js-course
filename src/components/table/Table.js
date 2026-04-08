import { ExcelComponent } from '@core/ExcelComponent'
import { createTable, getHightlight } from './table.template'
import { $ } from '@core/dom.js'
import { resizeHandler } from './table.resize'
import { isCell, shouldResize, matrix } from './table.functions'
import { TableSelection } from './TableSelection'

export class Table extends ExcelComponent {
  static className = 'excel__table'

  constructor($root) {
    super($root, {
      listeners: ['mousedown'],
    })
    this.$highlight = $.create('span', 'highlight')
  }

  toHTML() {
    return createTable()
  }

  prepare() {
    this.selection = new TableSelection()
  }

  init() {
    super.init()
    const $cell = this.$root.find('[data-id="0:0"]')
    this.selection.select($cell)
  }

  highlightOn(type, position) {
    let options = getHightlight(type, position)
    this.$highlight.css({ ...options, opacity: 1 })
    this.$root.append(this.$highlight)
  }

  highlightOff() {
    this.$highlight.css({
      opacity: 0,
    })
  }

  onMousedown(event) {
    if (isCell(event)) {
      const $target = $(event.target)

      if (event.shiftKey) {
        const $cells = matrix(this.selection.current, $target).map((id) =>
          this.$root.find(`[data-id="${id}"]`)
        )
        this.selection.selectGroup($cells)
      } else {
        this.selection.select($target)
      }
    } else if (shouldResize(event)) {
      resizeHandler(
        this.$root,
        event,
        this.highlightOn.bind(this),
        this.highlightOff.bind(this)
      )
    }
  }
}
