import { Page } from '@/core/Page'
import { $ } from '../../core/dom'

export class DashboardPage extends Page {
  getRoot() {
    return $.create('div', 'db').html(`        <div class="db__header">
          <h1>Dashboard</h1>
        </div>
        <div class="db__new">
          <div class="db__view">
            <a class="db__create">
              Новая <br />
              таблица
            </a>
          </div>
        </div>`)
  }
}
