import { ExcelComponent } from '@core/ExcelComponent'
import { createTable, getHightlight } from './table.template'
import { $ } from '@core/dom.js'
import { resizeHandler } from './table.resize'
import { shouldResize } from './table.functions'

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
    if (shouldResize(event)) {
      resizeHandler(
        this.$root,
        event,
        this.highlightOn.bind(this),
        this.highlightOff.bind(this)
      )
    }
  }
}
