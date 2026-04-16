import { Excel, Header, Toolbar, Formula, Table } from '@/components'
import { createStore } from '@core/store/createStore'
import { rootReducer } from '@/store/rootReducer'
import { storage, debounce } from '@core/utils'
import { Page } from '@/core/Page'
import { normalizeInitialState } from '@/store/initialState'
import { storageName } from '@core/utils'

export class ExcelPage extends Page {
  getRoot() {
    const params = this.params || Date.now().toString()
    const state = storage(storageName(params))
    const store = createStore(rootReducer, normalizeInitialState(state))
    const stateListener = debounce((state) => {
      storage(storageName(params), state)
    }, 300)

    store.subscribe(stateListener)

    this.excel = new Excel({
      components: [Header, Toolbar, Formula, Table],
      store,
    })

    return this.excel.getRoot()
  }

  afterRender() {
    this.excel.init()
  }

  destroy() {
    this.excel.destroy()
  }
}
