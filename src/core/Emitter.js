export class Emitter {
  constructor() {
    this.listeners = {}
  }

  emit(event, ...args) {
    if (!this.listeners[event]) {
      throw new Error(`No event ${event} in that emitter`)
    }
    if (Array.isArray(this.listeners[event])) {
      this.listeners[event].forEach((fn) => fn(...args))
    }
  }

  subscribe(event = '', fn) {
    this.listeners[event] ||= []
    this.listeners[event].push(fn)

    return () => {
      delete this.listeners[event]
    }
  }
}
