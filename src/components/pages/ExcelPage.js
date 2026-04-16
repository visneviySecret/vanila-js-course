import { Excel, Header, Toolbar, Formula, Table } from '@/components'
import { createStore } from '@core/store/createStore'
import { rootReducer } from '@/store/rootReducer'
import { Page } from '@/core/Page'
import { normalizeInitialState } from '@/store/initialState'
import { StateProcessor, LocalStorageClient } from '@core/page/StateProcessor'

export class ExcelPage extends Page {
  constructor(param) {
    super(param)
    this.storeSub = null
    this.precessor = new StateProcessor(new LocalStorageClient(param))
  }
  async getRoot() {
    const state = await this.precessor.get()
    const store = createStore(rootReducer, normalizeInitialState(state))
    this.storeSub = store.subscribe(this.precessor.listen)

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
    this.storeSub.unsubscribe()
  }
}
