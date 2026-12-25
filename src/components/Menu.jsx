import { Link, NavLink, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { categorias } from '../data/categorias.js'
import { load, save } from '../utils/storage.js'

const t = (text, language) => window.RoadmapI18n.translate(text, language)

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  )
}

function SystemIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
    </svg>
  )
}

export default function Menu({ language, onLanguageChange }) {
  const rota = useLocation().pathname.slice(1)
  const [menuAberto, setMenuAberto] = useState(false)
  const [tema, setTema] = useState(() => {
    const salvo = load('tema', null)
    return ['claro', 'escuro', 'sistema'].includes(salvo) ? salvo : 'sistema'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = tema
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)')
    const atualizarEsquema = () => {
      document.documentElement.dataset.colorScheme =
        tema === 'sistema' ? (prefersLight.matches ? 'claro' : 'escuro') : tema
    }
    atualizarEsquema()
    save('tema', tema)
    if (tema === 'sistema') {
      prefersLight.addEventListener('change', atualizarEsquema)
      return () => prefersLight.removeEventListener('change', atualizarEsquema)
    }
  }, [tema])

  useEffect(() => {
    setMenuAberto(false)
  }, [rota])

  useEffect(() => {
    if (!menuAberto) return
    const fecharComEscape = (event) => {
      if (event.key === 'Escape') setMenuAberto(false)
    }
    document.addEventListener('keydown', fecharComEscape)
    return () => document.removeEventListener('keydown', fecharComEscape)
  }, [menuAberto])

  return (
    <header className="top">
      <div className="wrap principal">
        <button
          type="button"
          id="menu-toggle"
          className="menu-botao"
          aria-label={t(menuAberto ? 'Fechar menu' : 'Abrir menu', language)}
          aria-expanded={menuAberto}
          aria-controls="menu-links"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link className="logo" to="/">
          roadmap<span>2027</span>
        </Link>
        <div className="acoes-menu">
          <div className="idioma-toggle" role="group" aria-label={t('Escolha o idioma', language)}>
            {['pt', 'en'].map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={language === option}
                onClick={() => onLanguageChange(option)}
              >
                {option.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="tema-opcoes" role="group" aria-label={t('Tema', language)}>
            <button
              type="button"
              aria-label={t('Claro', language)}
              title={t('Claro', language)}
              aria-pressed={tema === 'claro'}
              onClick={() => setTema('claro')}
            >
              <SunIcon />
            </button>
            <button
              type="button"
              aria-label={t('Sistema', language)}
              title={t('Sistema', language)}
              aria-pressed={tema === 'sistema'}
              onClick={() => setTema('sistema')}
            >
              <SystemIcon />
            </button>
            <button
              type="button"
              aria-label={t('Escuro', language)}
              title={t('Escuro', language)}
              aria-pressed={tema === 'escuro'}
              onClick={() => setTema('escuro')}
            >
              <MoonIcon />
            </button>
          </div>
        </div>
        {menuAberto && (
          <button
            type="button"
            className="menu-backdrop"
            aria-label={t('Fechar menu', language)}
            onClick={() => setMenuAberto(false)}
          />
        )}
        <nav
          id="menu-links"
          className="menu-categorias menu-dropdown"
          aria-label={t('Navegação principal', language)}
          hidden={!menuAberto}
        >
          {categorias
            .flatMap((c) => c.itens)
            .map(([rota, titulo]) => (
              <NavLink key={rota} to={'/' + rota} onClick={() => setMenuAberto(false)}>
                {t(titulo, language)}
              </NavLink>
            ))}
        </nav>
      </div>
    </header>
  )
}
