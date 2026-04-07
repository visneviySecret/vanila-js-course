import { ExcelComponent } from '@core/ExcelComponent'
import { createTable } from './table.template'
import { $ } from '@core/dom.js'

export class Table extends ExcelComponent {
  static className = 'excel__table'

  constructor($root) {
    super($root, {
      listeners: ['mousedown'],
    })
  }

  toHTML() {
    return createTable()
  }

  onMousedown(event) {
    if (event.target.dataset.resize) {
      const $resizer = $(event.target)
      const $parent = $resizer.closest('[data-type="resizable"]')
      const coords = $parent.getCoords()
      const type = $resizer.data.resize
      let cells =
        type === 'col'
          ? this.$root.findAll(`[data-col="${$parent.data.col}"]`)
          : []

      document.onmousemove = (e) => {
        if (type === 'col') {
          const delta = e.pageX - coords.right
          const value = coords.width + delta

          cells.forEach((column) => {
            column.style.width = value + 'px'
          })
        } else {
          document.onmousemove = (e) => {
            const delta = e.pageY - coords.bottom
            const value = coords.height + delta
            $parent.css({ height: value + 'px' })
          }
        }
      }

      document.onmouseup = () => {
        document.onmousemove = null
        cells = []
      }
    }
  }
}
