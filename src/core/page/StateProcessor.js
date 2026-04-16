import { storage, debounce } from '@core/utils'
import { storageName } from '@core/utils'

export class StateProcessor {
  constructor(client, delay = 300) {
    this.client = client
    this.listen = debounce(this.listen.bind(this), delay)
  }
  listen(state) {
    this.client.save(state)
  }
  get() {
    return this.client.get()
  }
}

export class LocalStorageClient {
  constructor(name) {
    this.name = storageName(name)
  }
  save(state) {
    storage(this.name, state)
    return Promise.resolve()
  }
  get() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(storage(this.name))
      }, 1500)
    })
  }
}
