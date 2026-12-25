import { useState } from 'react'
import { load, save } from '../utils/storage.js'

const t = (text, language) => window.RoadmapI18n.translate(text, language)

// Reduz a imagem antes de salvar no navegador
async function reduzir(arquivo, limite = 600) {
  const img = await createImageBitmap(arquivo)
  const escala = Math.min(1, limite / Math.max(img.width, img.height))
  const tela = document.createElement('canvas')
  tela.width = img.width * escala
  tela.height = img.height * escala
  tela.getContext('2d').drawImage(img, 0, 0, tela.width, tela.height)
  return tela.toDataURL('image/jpeg', 0.85)
}

export default function Perfil({ language }) {
  const [foto, setFoto] = useState(() => load('foto', './fotos/perfil.jpg'))
  const [falhou, setFalhou] = useState(false)

  async function escolher(e) {
    const arquivo = e.target.files[0]
    if (!arquivo) return
    try {
      const url = await reduzir(arquivo)
      setFoto(url)
      setFalhou(false)
      save('foto', url)
    } catch {
      alert(t('Não consegui abrir essa imagem. Use JPG ou PNG.', language))
    }
  }

  return (
    <div className="perfil-area">
      <label className="perfil">
        {falhou ? (
          <span className="foto vazia">
            {t('Clique para', language)}
            <br />
            {t('escolher sua foto', language)}
          </span>
        ) : (
          <img
            className="foto"
            src={foto}
            alt={t('Minha foto', language)}
            onError={() => setFalhou(true)}
          />
        )}
        <input
          type="file"
          accept="image/*"
          aria-label={t('Trocar foto', language)}
          onChange={escolher}
        />
      </label>
    </div>
  )
}
