const CODES = {
  A: 65,
  Z: 90,
}

export function createTable(rowsCount = 15) {
  const colsCount = CODES.Z - CODES.A + 1
  const rows = []
  const cols = new Array(colsCount).fill('').map(toChar).map(toCol).join('')
  rows.push(toRow(cols))

  for (let row = 0; row < rowsCount; row++) {
    const cells = new Array(colsCount).fill('').map(toCell(row)).join('')
    rows.push(toRow(cells, row + 1))
  }

  return rows.join('')
}

function toRow(content, index = '') {
  const resize = index ? '<div class="row-resize" data-resize="row"></div>' : ''
  return `
      <div class="row" data-type="resizable" data-row=${index}>
          <div class="row-info">
            ${index}
            ${resize}
          </div>
          <div class="row-data" data-type="content">${content}</div>
      </div>
    `
}

function toCol(col, index) {
  return `
      <div class="column" data-type="resizable" data-col=${index}>
        ${col}
        <div class="col-resize" data-resize="col" ></div>
      </div>
    `
}

function toCell(row) {
  return function (el, col) {
    return `
      <div
        class="cell"
        contenteditable=""
        data-type="cell"
        data-col="${col}"
        data-id="${row}:${col}"
      ></div>
    `
  }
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
