import { CHANGE_TEXT, CHANGE_TITLE, TABLE_RESIZE } from './types'

export function rootReducer(state, action) {
  let prevState
  switch (action.type) {
    case '__INIT__':
      return { ...state }
    case TABLE_RESIZE:
      const field = action.data.type === 'col' ? 'colState' : 'rowState'
      prevState = state[field] || {}
      prevState[action.data.id] = action.data.value
      return { ...state, [field]: prevState }

    case CHANGE_TEXT:
      prevState = state['dataState'] || {}
      prevState[action.data.id] = action.data.value
      return { ...state, currentText: action.data.value, dataState: prevState }
    case CHANGE_TITLE:
      return { ...state, appTitle: action.data }
    default:
      return state
  }
}
