import { useEffect, useRef, useState } from 'react'
import ContentPage from './ContentPage.jsx'

const t = (text, language) => window.RoadmapI18n.translate(text, language)

export default function Areas({ html, language }) {
  const [q, setQ] = useState('')
  const ref = useRef(null)
  useEffect(() => {
    ref.current.querySelectorAll('details.area').forEach((a) => {
      a.style.display = a.textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none'
    })
  }, [q])
  return (
    <div ref={ref}>
      <input
        id="q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t('Buscar área ou assunto', language)}
        aria-label={t('Buscar', language)}
      />
      <ContentPage html={html} language={language} />
    </div>
  )
}
