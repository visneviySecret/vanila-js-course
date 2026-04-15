import { toInlineStyles } from '@/core/utils'
import { parse } from '@/core/parse'
const CODES = {
  A: 65,
  Z: 90,
}
const DEFAULT_WIDTH = 120
const DEFAULT_HEIGHT = 24
export function createTable(rowsCount = 15, state) {
  const rowState = state.rowState || {}
  const colsCount = CODES.Z - CODES.A + 1
  const rows = []
  const cols = new Array(colsCount)
    .fill('')
    .map(toChar)
    .map(withWidthFrom(state))
    .map(toCol)
    .join('')
  rows.push(toRow(cols))

  for (let row = 0; row < rowsCount; row++) {
    const cells = new Array(colsCount)
      .fill('')
      .map(withWidthFrom(state))
      .map(toCell(row))
      .join('')
    rows.push(toRow(cells, row + 1, rowState))
  }

  return rows.join('')
}

function toRow(content, index = '', rowState = {}) {
  const resize = index ? '<div class="row-resize" data-resize="row"></div>' : ''
  const height = getHeight(rowState, index)
  return `
      <div class="row" data-type="resizable" data-row=${index} style="height: ${height}">
          <div class="row-info">
            ${index}
            ${resize}
          </div>
          <div class="row-data" data-type="content">${content}</div>
      </div>
    `
}

function toCol({ col, index, width }) {
  return `
      <div class="column" data-type="resizable" data-col=${index} style="width: ${width}">
        ${col}
        <div class="col-resize" data-resize="col" ></div>
      </div>
    `
}

function toCell(row) {
  return function ({ index: col, width, dataState, stylesState }) {
    const id = `${row}:${col}`
    const data = dataState[id]
    const styles = toInlineStyles(stylesState[id])
    return `
      <div
        class="cell"
        contenteditable=""
        data-type="cell"
        data-col="${col}"
        data-id="${id}"
        data-value="${data || ''}"
        style="${styles}; width: ${width}"
      >${parse(data) ?? ''}</div>
    `
  }
}

function withWidthFrom(state) {
  return (col, index) => {
    return {
      col,
      index,
      width: getWidth(state.colState, index),
      dataState: state.dataState,
      stylesState: state.stylesState,
    }
  }
}

function getWidth(state, index) {
  return (state[index] || DEFAULT_WIDTH) + 'px'
}

function getHeight(state, index) {
  return (state[index] || DEFAULT_HEIGHT) + 'px'
}

function toChar(_, index) {
  return String.fromCharCode(index + CODES.A)
}

export function getHightlight(type, position) {
  if (type === 'col') {
    return {
      top: 0,
      left: position + 'px',
      transform: 'translateX(-50%)',
      height: '100%',
      width: '2px',
    }
  } else {
    return {
      top: position + 'px',
      left: 0,
      transform: 'translateY(-50%)',
      height: '2px',
      width: '100%',
    }
  }
}
