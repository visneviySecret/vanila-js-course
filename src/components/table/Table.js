import { ExcelComponent } from '@core/ExcelComponent'
import { createTable, getHightlight } from './table.template'
import { $ } from '@core/dom.js'
import { resizeHandler } from './table.resize'
import { isCell, shouldResize, matrix, nextSelector } from './table.functions'
import { TableSelection } from './TableSelection'
import { directions, keyEvents } from './table.const'

export class Table extends ExcelComponent {
  static className = 'excel__table'

  constructor($root, options = {}) {
    super($root, {
      listeners: ['mousedown', 'keydown', 'input'],
      name: 'Table',
      ...options,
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
    this.selectCell($this.$root.find('[data-id="0:0"]'))

    this.$on('formula:input', (text) => {
      this.selection.current.text(text)
    })
    this.$on('formula:enter', () => {
      this.selection.current.focus()
    })
  }

  selectCell($cell) {
    this.selection.select($cell)
    this.$emit('table:select', $cell)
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
      this.$emit('table:select', $target)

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

  onInput(event) {
    this.$emit('table:input', $(event.target))
  }

  onKeydown(event) {
    const { key } = event
    if (keyEvents.includes(key) && !event.shiftKey) {
      event.preventDefault()
      // TODO: hardcode
      const limit = { col: 90 - 65, row: 15 }
      const direction = directions[key]
      const current = this.selection.current.id(true)
      const next = nextSelector(direction, current, limit)
      const $next = this.$root.find(next)
      this.selectCell($next)
    }
  }
}
