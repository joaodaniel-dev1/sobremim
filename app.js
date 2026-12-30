const ler = (k, padrao) => {
  try {
    return JSON.parse(localStorage.getItem('r27:' + k)) ?? padrao
  } catch {
    return padrao
  }
}
const gravar = (k, v) => {
  try {
    localStorage.setItem('r27:' + k, JSON.stringify(v))
  } catch {}
}
const $ = (s) => document.querySelector(s)

// Fundo ambiente suave em todas as páginas
if (!document.querySelector('.ambient-background')) {
  const ambiente = document.createElement('div')
  ambiente.className = 'ambient-background'
  ambiente.setAttribute('aria-hidden', 'true')
  ambiente.innerHTML = '<span></span><span></span><span></span>'
  document.body.prepend(ambiente)

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const movimentos = [
      ['translate3d(0, 0, 0) scale(1)', 'translate3d(18vw, 12vh, 0) scale(1.12)'],
      ['translate3d(0, 0, 0) scale(1)', 'translate3d(-16vw, -10vh, 0) scale(0.88)'],
      ['translate3d(0, 0, 0) scale(1)', 'translate3d(-8vw, 24vh, 0) scale(1.18)'],
    ]
    ;[...ambiente.children].forEach((orb, index) => {
      orb.animate(
        movimentos[index].map((transform) => ({ transform })),
        {
          duration: 16000 + index * 4000,
          direction: 'alternate',
          easing: 'ease-in-out',
          iterations: Infinity,
        },
      )
    })

    const inicioAmbiental = performance.now()
    const moverAmbiente = (agora) => {
      const tempo = ((agora - inicioAmbiental) / 1000) % 24
      const ondas = ambiente.querySelectorAll('span')
      ondas.forEach((orb, index) => {
        const fase = tempo * (0.24 + index * 0.04) + index * 2.1
        const x = Math.sin(fase) * (10 + index * 4)
        const y = Math.cos(fase * 0.8) * (7 + index * 3)
        orb.style.transform = `translate3d(${x}vw, ${y}vh, 0) scale(${1 + Math.sin(fase * 0.6) * 0.08})`
      })
      requestAnimationFrame(moverAmbiente)
    }
    requestAnimationFrame(moverAmbiente)
  }
}

// Tema claro/escuro com preferência salva
const preferenciaTemaSalva = ler('tema', 'sistema')
let preferenciaTema = ['claro', 'escuro', 'sistema'].includes(preferenciaTemaSalva)
  ? preferenciaTemaSalva
  : 'sistema'
const preferirClaro = window.matchMedia('(prefers-color-scheme: light)')
function aplicarTema() {
  document.documentElement.dataset.theme = preferenciaTema
  document.documentElement.dataset.colorScheme =
    preferenciaTema === 'sistema' ? (preferirClaro.matches ? 'claro' : 'escuro') : preferenciaTema
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.themeOption === preferenciaTema))
  })
}
document.querySelectorAll('[data-theme-option]').forEach((button) => {
  button.onclick = () => {
    preferenciaTema = button.dataset.themeOption
    gravar('tema', preferenciaTema)
    aplicarTema()
  }
})
preferirClaro.addEventListener('change', () => {
  if (preferenciaTema === 'sistema') aplicarTema()
})
aplicarTema()

if (
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  'IntersectionObserver' in window
) {
  const elementosAnimados = document.querySelectorAll(
    [
      'main > section',
      'main > div',
      'main .card',
      'main .area',
      'main .phase',
      'main .projectbox',
      'main .note',
      'main .stat',
      'main .resume-card',
      'main .resource',
      'main .res',
      'main .score',
      'main .per',
      'main .galeria-img',
      'main .categoria',
      'main .cartao',
      'main .ai-project-card',
      'main .campus-banner',
    ].join(', '),
  )
  const observador = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return
        entrada.target.classList.add('is-visible')
        observer.unobserve(entrada.target)
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
  )

  elementosAnimados.forEach((elemento) => {
    elemento.classList.add('motion-reveal')
    observador.observe(elemento)
  })
}

const traduzirUI = (texto) =>
  window.RoadmapI18n.translate(texto, document.documentElement.lang === 'en' ? 'en' : 'pt')

// Caixas de marcação e barra de progresso
const caixas = [...document.querySelectorAll('input[type=checkbox]')]
const obrigatorias = caixas.filter((caixa) => !caixa.hasAttribute('data-optional'))
function progresso() {
  if (!$('#bar')) return
  const n = obrigatorias.filter((caixa) => caixa.checked).length
  $('#bar').style.width = (n / obrigatorias.length) * 100 + '%'
  const count = $('#count')
  if (count) {
    const idioma = document.documentElement.lang === 'en' ? 'en' : 'pt'
    count.textContent = `${n} ${window.RoadmapI18n.translate('de', idioma)} ${obrigatorias.length} ${window.RoadmapI18n.translate(count.dataset.countLabel || 'metas', idioma)} ${window.RoadmapI18n.translate(count.dataset.completedLabel || 'concluídas', idioma)}`
  }
}
caixas.forEach((c, i) => {
  const k = c.dataset.k || 'm' + i
  c.checked = ler(k, false)
  c.onchange = () => {
    gravar(k, c.checked)
    progresso()
  }
})
progresso()

// Busca nas áreas
if ($('#q'))
  $('#q').oninput = (e) =>
    document.querySelectorAll('details.area').forEach((a) => {
      a.style.display = a.textContent.toLowerCase().includes(e.target.value.toLowerCase())
        ? ''
        : 'none'
    })

// Foco de 50 minutos e horas da semana
if ($('#tm')) {
  let t,
    horas = ler('h', 0)
  const mostrar = () => {
    $('#hrs').textContent = horas
    gravar('h', horas)
  }
  const parar = () => {
    clearInterval(t)
    t = null
    $('#tm').textContent = traduzirUI('Iniciar foco de 50 min')
  }
  $('#plus').onclick = () => {
    horas++
    mostrar()
  }
  $('#zero').onclick = () => {
    horas = 0
    mostrar()
  }
  $('#tm').onclick = () => {
    if (t) return parar()
    const fim = Date.now() + 3000000
    $('#tm').textContent = 'Parar'
    t = setInterval(() => {
      const r = Math.max(0, Math.round((fim - Date.now()) / 1000))
      $('#clk').textContent =
        String(Math.floor(r / 60)).padStart(2, '0') + ':' + String(r % 60).padStart(2, '0')
      if (!r) parar()
    }, 500)
  }
  mostrar()
  document.addEventListener('roadmap-language-change', () => {
    if (!t) $('#tm').textContent = traduzirUI('Iniciar foco de 50 min')
    progresso()
  })
}
// Foto de perfil: clique no círculo para trocar
if ($('#arquivo')) {
  const img = $('#foto'),
    salva = ler('foto', null)
  img.onerror = () => {
    img.hidden = true
    $('#vazia').hidden = false
  }
  img.src = salva || 'fotos/perfil.webp'
  $('#arquivo').onchange = async (e) => {
    try {
      const b = await createImageBitmap(e.target.files[0])
      const escala = Math.min(1, 600 / Math.max(b.width, b.height))
      const tela = document.createElement('canvas')
      tela.width = b.width * escala
      tela.height = b.height * escala
      tela.getContext('2d').drawImage(b, 0, 0, tela.width, tela.height)
      img.src = tela.toDataURL('image/jpeg', 0.85)
      img.hidden = false
      $('#vazia').hidden = true
      gravar('foto', img.src)
    } catch {
      alert('Use uma imagem JPG ou PNG.')
    }
  }
}
