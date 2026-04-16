import { storage } from '@core/utils'

function toHTML(key) {
  const model = storage(key)
  const id = key.split(':')[1]
  const title = model.appTitle
  const date = model.lastOpened
  const dateValue = new Date(date).toLocaleDateString()
  const timeValue = new Date(date).toLocaleTimeString()
  return `
    <li class="db__record">
      <a href="#excel/${id}">${title}</a>
      <strong>${dateValue} ${timeValue}</strong>
    </li>
  `
}

function getAllKeys() {
  const keys = []
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (!key.includes('excel')) {
      continue
    }
    keys.push(key)
  }
  return keys
}
export function createRecordsTable() {
  const keys = getAllKeys()
  if (keys.length === 0) {
    return `<p>Вы пока не создали ни одной таблицы</p>`
  }
  return `
    <div class="db__list-header">
      <span>Название</span>
      <span>Дата открытия</span>
    </div>  
    <ul class="db__list">
      ${keys.map(toHTML).join('')}
    </ul>
  `
}
