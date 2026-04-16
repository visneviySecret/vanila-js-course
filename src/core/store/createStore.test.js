import { createStore } from './createStore'

describe('TEST', () => {
  test('should be defined', () => {
    const store = createStore(() => {}, {})
    expect(store).toBeDefined()
  })
})
