import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/base.css'
import './styles/app.css'
import './styles/tema.css'
import './utils/i18n.js'
import { load } from './utils/storage.js'

const temaSalvo = load('tema', 'sistema')
const temaInicial = ['claro', 'escuro', 'sistema'].includes(temaSalvo) ? temaSalvo : 'sistema'
document.documentElement.dataset.theme = temaInicial
document.documentElement.dataset.colorScheme =
  temaInicial === 'sistema'
    ? window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'claro'
      : 'escuro'
    : temaInicial
document.documentElement.lang = load('idioma', 'pt') === 'en' ? 'en' : 'pt-BR'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <App />
  </HashRouter>,
)
