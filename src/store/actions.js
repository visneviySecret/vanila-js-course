import { CHANGE_TEXT, CHANGE_TITLE, TABLE_RESIZE } from './types'

export function tableResize(data) {
  return {
    type: TABLE_RESIZE,
    data,
  }
}

export function changeText(text) {
  return {
    type: CHANGE_TEXT,
    data: text,
  }
}

export function changeTitle(text) {
  return {
    type: CHANGE_TITLE,
    data: text,
  }
}
