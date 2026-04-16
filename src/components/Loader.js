import { $ } from '@core/dom.js'

export function Loader() {
  return $.create('div', 'loader').html(`
    <div class="lds-grid">
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
      <div></div>
    </div>`)
}
