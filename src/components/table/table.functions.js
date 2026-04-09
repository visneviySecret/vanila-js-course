import { range } from '@core/utils.js'
import { directions } from './table.const'

export function shouldResize(event) {
  return event.target.dataset.resize
}

export function isCell(event) {
  return event.target.dataset.type === 'cell'
}

export function matrix($current, $target) {
  const current = $current.id(true)
  const target = $target.id(true)
  const cols = range(current.col, target.col)
  const rows = range(current.row, target.row)
  return rows.reduce((acc, row) => {
    cols.forEach((col) => acc.push(`${row}:${col}`))
    return acc
  }, [])
}

export function nextSelector(direction, { col, row }, limit) {
  switch (direction) {
    case directions.ArrowDown:
      if (row + 1 < limit.row) row++
      break
    case directions.ArrowUp:
      if (row > 0) row--
      break
    case directions.ArrowRight:
      if (col < limit.col) col++
      break
    case directions.ArrowLeft:
      if (col > 0) col--
      break
  }
  return `[data-id="${row}:${col}"]`
}
