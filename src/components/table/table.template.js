const CODES = {
  A: 65,
  Z: 90,
}

export function createTable(rowsCount = 15) {
  const colsCount = CODES.Z - CODES.A + 1
  const rows = []
  const cols = new Array(colsCount).fill('').map(toChar).map(toCol).join('')
  rows.push(toRow(cols))

  for (let i = 0; i < rowsCount; i++) {
    const cells = new Array(colsCount).fill('').map(toCell).join('')
    rows.push(toRow(cells, i + 1))
  }

  return rows.join('')
}

function toRow(content, index = '') {
  return `
      <div class="row">
          <div class="row-info">${index}</div>
          <div class="row-data">${content}</div>
      </div>
    `
}

function toCol(col) {
  return `
      <div class="column">${col}</div>
    `
}

function toCell() {
  return `
      <div class="cell" contenteditable=""></div>
    `
}

function toChar(_, index) {
  return String.fromCharCode(index + CODES.A)
}
