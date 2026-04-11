import { $ } from '@core/dom.js'

export function resizeHandler($root, event, highlightOn, highlightOff) {
  return new Promise((resolve) => {
    const $resizer = $(event.target)
    const $parent = $resizer.closest('[data-type="resizable"]')
    const coords = $parent.getCoords()
    const rootTop = $root.getCoords().top
    const type = $resizer.data.resize

    let value

    const hightlightPosition =
      type === 'col' ? coords.right : coords.bottom - rootTop
    const sizeProp = type === 'col' ? { height: '100vh' } : { width: '100vw' }

    highlightOn(type, hightlightPosition, $resizer)

    $resizer.css({ opacity: 1, ...sizeProp })

    document.onmousemove = (e) => {
      if (type === 'col') {
        const delta = e.pageX - coords.right
        value = coords.width + delta

        $resizer.css({ right: -delta + 'px' })
      } else {
        document.onmousemove = (e) => {
          const delta = e.pageY - coords.bottom
          value = coords.height + delta
          $resizer.css({ bottom: -delta + 'px' })
        }
      }
    }

    document.onmouseup = () => {
      document.onmousemove = null
      document.onmouseup = null
      let options
      if (type === 'col') {
        const cells = $root.findAll(`[data-col="${$parent.data.col}"]`)
        cells.forEach((column) => {
          column.style.width = value + 'px'
        })
        options = {
          opacity: 0,
          right: '-1px',
          height: '24px',
        }
      } else {
        $parent.css({ height: value + 'px' })
        options = {
          opacity: 0,
          bottom: '-1px',
          width: '40px',
        }
      }
      resolve({
        value,
        type,
        id: $parent.data[type],
      })
      $resizer.css(options)
      highlightOff($resizer)
    }
  })
}
