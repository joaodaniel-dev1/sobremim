import { useEffect, useMemo, useRef } from 'react'
import { load, save } from '../utils/storage.js'

export default function ContentPage({ html, language = 'pt' }) {
  const ref = useRef(null)
  const inner = useMemo(
    () => ({
      __html: window.RoadmapI18n.translateHtml(html, language),
    }),
    [html, language],
  )

  useEffect(() => {
    const boxes = [...ref.current.querySelectorAll('input[type=checkbox]')]
    const requiredBoxes = boxes.filter((box) => !box.hasAttribute('data-optional'))
    const update = () => {
      const bar = ref.current.querySelector('#bar')
      if (!bar) return
      const n = requiredBoxes.filter((box) => box.checked).length
      bar.style.width = `${(n / requiredBoxes.length) * 100}%`
      const count = ref.current.querySelector('#count')
      if (count) {
        const label = window.RoadmapI18n.translate(count.dataset.countLabel || 'metas', language)
        const completed = window.RoadmapI18n.translate(
          count.dataset.completedLabel || 'concluídas',
          language,
        )
        count.textContent = `${n} ${window.RoadmapI18n.translate('de', language)} ${requiredBoxes.length} ${label} ${completed}`
      }
    }
    const cleanups = boxes.map((box, i) => {
      const key = box.dataset.k || `m${i}`
      box.checked = load(key, false)
      const onChange = () => {
        save(key, box.checked)
        update()
      }
      box.addEventListener('change', onChange)
      return () => box.removeEventListener('change', onChange)
    })
    update()
    return () => cleanups.forEach((f) => f())
  }, [html, language])

  return <section ref={ref} dangerouslySetInnerHTML={inner} />
}
