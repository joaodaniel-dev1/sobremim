import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { pages } from './routes.js'
import Home from './pages/Home.jsx'
import ContentPage from './pages/ContentPage.jsx'
import Fotos from './pages/Fotos.jsx'
import Areas from './pages/Areas.jsx'
import Menu from './components/Menu.jsx'
import FocusTimer from './components/FocusTimer.jsx'
import { load, save } from './utils/storage.js'

export default function App() {
  const [language, setLanguage] = useState(() => (load('idioma', 'pt') === 'en' ? 'en' : 'pt'))

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR'
    save('idioma', language)
  }, [language])

  return (
    <>
      <Menu language={language} onLanguageChange={setLanguage} />
      <main className="wrap">
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          {pages.map((p) => (
            <Route
              key={p.path}
              path={p.path}
              element={
                p.path === 'areas' ? (
                  <Areas html={p.html} language={language} />
                ) : (
                  <>
                    <ContentPage key={p.path} html={p.html} language={language} />
                    {p.path === 'metodo' && <FocusTimer language={language} />}
                  </>
                )
              }
            />
          ))}
          <Route path="fotos" element={<Fotos language={language} />} />
        </Routes>
      </main>
    </>
  )
}
