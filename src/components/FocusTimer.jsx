import { useEffect, useState } from 'react'
import { load, save } from '../utils/storage.js'

const t = (text, language) => window.RoadmapI18n.translate(text, language)

export default function FocusTimer({ language }) {
  const [end, setEnd] = useState(null)
  const [left, setLeft] = useState(3000)
  const [hours, setHours] = useState(() => load('h', 0))

  useEffect(() => save('h', hours), [hours])
  useEffect(() => {
    if (!end) return
    const t = setInterval(() => {
      const r = Math.max(0, Math.round((end - Date.now()) / 1000))
      setLeft(r)
      if (!r) setEnd(null)
    }, 500)
    return () => clearInterval(t)
  }, [end])

  const toggle = () => {
    if (end) return setEnd(null)
    setLeft(3000)
    setEnd(Date.now() + 3000000)
  }
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  return (
    <section id="metodo">
      <button onClick={toggle}>
        {end ? t('Parar', language) : t('Iniciar foco de 50 min', language)}
      </button>
      <span id="clk">
        {mm}:{ss}
      </span>
      <p>
        {t('Horas nesta semana:', language)} <b>{hours}</b> {t('de', language)} 24{' '}
        <button onClick={() => setHours(hours + 1)}>{t('+1 hora', language)}</button>{' '}
        <button onClick={() => setHours(0)}>{t('Zerar semana', language)}</button>
      </p>
    </section>
  )
}
