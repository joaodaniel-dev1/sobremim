// Edite aqui o menu e os cartões da página inicial
const categorias = [
  {
    nome: 'Planejamento de Estudos',
    imagem: {
      src: 'areas/software-engineering.jpg',
      alt: 'Código de programação em uma tela de computador',
    },
    itens: [
      ['ufmg', 'Grade'],
      ['areas', 'Áreas'],
      ['calendario', 'Calendário'],
    ],
  },
  {
    nome: 'Práticas',
    imagem: {
      src: 'areas/artificial-intelligence.jpg',
      alt: 'Ilustração de inteligência artificial em um chip',
    },
    itens: [
      ['projeto', 'Projetos'],
      ['metas', 'Metas'],
    ],
  },
  {
    nome: 'Recursos',
    imagem: {
      src: 'areas/data-science.jpg',
      alt: 'Painéis de dados e gráficos em uma tela',
    },
    itens: [
      ['faculdev', 'Faculdev'],
      ['materiais', 'Materiais'],
    ],
  },
]

const atual = document.body.dataset.pagina
const link = (r) => r + '.html'
const a = (href, texto, ativo) => `<a href="${href}" class="${ativo ? 'active' : ''}">${texto}</a>`
const idiomaInicial = (() => {
  try {
    return JSON.parse(localStorage.getItem('r27:idioma')) === 'en' ? 'en' : 'pt'
  } catch {
    return 'pt'
  }
})()
document.getElementById('menu').innerHTML = `
  <div class="wrap principal">
    <button
      type="button"
      class="menu-botao"
      id="menu-toggle"
      aria-label="Abrir menu"
      aria-expanded="false"
      aria-controls="menu-links"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
    <a class="logo" href="index.html">roadmap<span>2027</span></a>
    <div class="acoes-menu">
      <div class="idioma-toggle" role="group" aria-label="Escolha o idioma">
        <button type="button" data-language-option="pt" aria-pressed="true">PT</button>
        <button type="button" data-language-option="en" aria-pressed="false">EN</button>
      </div>
      <div class="tema-opcoes" role="group" aria-label="Tema">
        <button type="button" data-theme-option="claro" aria-label="Claro" title="Claro">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l-1.42-1.42m11.3-11.3 1.42-1.42"
            />
          </svg>
        </button>
        <button type="button" data-theme-option="sistema" aria-label="Sistema" title="Sistema">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="13" rx="2" />
            <path d="M8 21h8m-4-4v4" />
          </svg>
        </button>
        <button type="button" data-theme-option="escuro" aria-label="Escuro" title="Escuro">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.5 8.5 0 1 0 20.2 15.4Z" />
          </svg>
        </button>
      </div>
    </div>
    <button
      type="button"
      class="menu-backdrop"
      id="menu-backdrop"
      aria-label="Fechar menu"
      hidden
    ></button>
    <nav
      id="menu-links"
      class="menu-categorias menu-dropdown"
      aria-label="Navegação principal"
      hidden
    >
      ${categorias
        .flatMap((c) => c.itens)
        .map(([r, t]) => a(link(r), t, r === atual))
        .join('')}
    </nav>
  </div>
`

const menuToggle = document.getElementById('menu-toggle')
const menuLinks = document.getElementById('menu-links')
const menuBackdrop = document.getElementById('menu-backdrop')
function definirMenu(aberto) {
  menuToggle.setAttribute('aria-expanded', String(aberto))
  const label = aberto ? 'Fechar menu' : 'Abrir menu'
  menuToggle.setAttribute(
    'aria-label',
    window.RoadmapI18n.translate(label, document.documentElement.lang === 'en' ? 'en' : 'pt'),
  )
  menuLinks.hidden = !aberto
  menuBackdrop.hidden = !aberto
}
menuToggle?.addEventListener('click', () => {
  const aberto = menuToggle.getAttribute('aria-expanded') === 'true'
  definirMenu(!aberto)
})
menuBackdrop?.addEventListener('click', () => definirMenu(false))
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true')
    definirMenu(false)
})
document.addEventListener('roadmap-language-change', () => {
  if (!menuToggle) return
  const aberto = menuToggle.getAttribute('aria-expanded') === 'true'
  definirMenu(aberto)
})

const cartoes = document.getElementById('categorias')
if (cartoes)
  cartoes.innerHTML = categorias
    .map(
      (c) =>
        `<section class="categoria"><div class="categoria-cabecalho"><img class="categoria-imagem" src="${c.imagem.src}" alt="${c.imagem.alt}" /><h2>${c.nome}</h2></div><div class="cartoes">${c.itens
          .filter(([r]) => r !== 'ufmg')
          .map(
            ([r, t]) =>
              `<a class="cartao" href="${link(r)}"><span class="cartao-icone" aria-hidden="true">${t.charAt(0)}</span><span class="cartao-texto"><b>${t}</b></span><span class="cartao-seta" aria-hidden="true">→</span></a>`,
          )
          .join('')}</div></section>`,
    )
    .join('')

window.setRoadmapLanguage = (language) => {
  const selected = language === 'en' ? 'en' : 'pt'
  try {
    localStorage.setItem('r27:idioma', JSON.stringify(selected))
  } catch {}
  document.documentElement.lang = selected === 'en' ? 'en' : 'pt-BR'
  window.RoadmapI18n.translateTree(document.documentElement, selected)
  document.querySelectorAll('[data-language-option]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.languageOption === selected))
  })
  document.dispatchEvent(new CustomEvent('roadmap-language-change', { detail: selected }))
}
document.querySelectorAll('[data-language-option]').forEach((button) => {
  button.onclick = () => window.setRoadmapLanguage(button.dataset.languageOption)
})
window.setRoadmapLanguage(idiomaInicial)
