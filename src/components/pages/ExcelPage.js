import { Excel, Header, Toolbar, Formula, Table } from '@/components'
import { createStore } from '@core/createStore'
import { rootReducer } from '@/store/rootReducer'
import { storage, debounce } from '@core/utils'
import { initialState } from '@/store/initialState'
import { Page } from '@/core/Page'

export class ExcelPage extends Page {
  getRoot() {
    const store = createStore(rootReducer, initialState)

    const stateListener = debounce((state) => {
      storage('excel-state', state)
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
