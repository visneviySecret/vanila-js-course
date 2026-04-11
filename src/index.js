import { Excel, Header, Toolbar, Formula, Table } from '@/components'
import { createStore } from './core/createStore'
import './scss/index.scss'
import { rootReducer } from './store/rootReducer'
import { storage } from '@core/utils'
import { initialState } from './store/initialState'

const store = createStore(rootReducer, initialState)

store.subscribe((state) => {
  storage('excel-state', state)
})

const excel = new Excel('#app', {
  components: [Header, Toolbar, Formula, Table],
  store,
})

excel.render()
