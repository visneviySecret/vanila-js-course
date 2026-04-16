import { defaultStyles, defaultTitle } from '@/constants.js'
const defaultState = {
  appTitle: defaultTitle,
  rowState: {},
  colState: {},
  dataState: {},
  stylesState: {},
  currentText: '',
  currentStyles: defaultStyles,
  lastOpened: new Date().toJSON(),
}
const normalize = (state) => ({
  ...state,
  currentStyles: defaultStyles,
  currentText: '',
})

export function normalizeInitialState(state) {
  return state ? normalize(state) : structuredClone(defaultState)
}
