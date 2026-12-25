import Foto from '../components/Foto.jsx'
import { fotos } from '../data/fotos.js'

const t = (text, language) => window.RoadmapI18n.translate(text, language)

export default function Fotos({ language }) {
  return (
    <section>
      <div className="section-head">
        <div>
          <div className="kicker">{t('Galeria', language)}</div>
          <h2>{t('Fotos', language)}</h2>
        </div>
      </div>
      <div className="galeria">
        {fotos.map((f) => (
          <figure key={f.arquivo}>
            <Foto arquivo={f.arquivo} alt={f.legenda} className="galeria-img" />
            <figcaption>{f.legenda}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
