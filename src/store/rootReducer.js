import { TABLE_RESIZE } from './types'

export function rootReducer(state, action) {
  switch (action.type) {
    case '__INIT__':
      return { ...state }
    case TABLE_RESIZE:
      const field = action.data.type === 'col' ? 'colState' : 'rowState'
      const prevState = state[field] || {}
      prevState[action.data.id] = action.data.value
      return { ...state, [field]: prevState }
    default:
      return state
  }
}
