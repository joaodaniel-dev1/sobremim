import { Link } from 'react-router-dom'
import Perfil from '../components/Perfil.jsx'
import { categorias } from '../data/categorias.js'

const t = (text, language) => window.RoadmapI18n.translate(text, language)

export default function Home({ language }) {
  return (
    <>
      <section className="portfolio-hero">
        <div className="portfolio-hero-inner">
          <div className="portfolio-copy">
            <span className="portfolio-eyebrow">{t('Ciência da Computação · UFMG', language)}</span>
            <h1>{t('O Espiritual Governa o Material.', language)}</h1>
            <p>
              {t(
                'Estudante de Ciência da Computação na UFMG, com foco em Engenharia de Software, Inteligência Artificial e Cibersegurança.',
                language,
              )}
            </p>
          </div>
          <Perfil language={language} />
        </div>
      </section>

      <section className="portfolio-intro">
        <div className="portfolio-intro-inner">
          <div>
            <span className="portfolio-eyebrow">{t('Sobre mim', language)}</span>
            <h2>{t('Formação acadêmica e Objetivo Profissional', language)}</h2>
          </div>
          <p>
            {t(
              'Minha formação em Ciência da Computação na UFMG é o ponto de partida. Estou construindo fundamentos em programação, algoritmos, estruturas de dados e Machine Learning.',
              language,
            )}
          </p>
          <p>
            {t(
              'Meu foco é aprender inglês fluente, engenharia de software e IA para criar sistemas complexos seguros, tomar decisões bem justificadas, arquitetar e aplicar soluções que possam ser testadas e mantidas.',
              language,
            )}
          </p>
        </div>
      </section>

      <section className="portfolio-highlights" aria-label={t('Resumo profissional', language)}>
        <article>
          <strong>UFMG</strong>
          <span>{t('Ciência da Computação', language)}</span>
        </article>
        <article>
          <strong>{t('Inteligência Artificial', language)}</strong>
          <span>{t('Área de interesse', language)}</span>
        </article>
        <article>
          <strong>{t('Cibersegurança e IA', language)}</strong>
          <span>{t('Projeto de estudo em desenvolvimento', language)}</span>
        </article>
      </section>

      <section className="campus-banner">
        <img
          src="./fotos/predio-50-anos-dcc-2026.jpg"
          alt="Prédio do Departamento de Ciência da Computação da UFMG"
        />
        <p className="campus-quote">
          <span>{t('Uma Porta Que Deus Abriu!', language)}</span>
          <span>{t('Deus Seja Louvado!', language)}</span>
          <small>
            {t(
              'Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te fortaleço, e te ajudo, e te sustento com a minha destra fiel. Isaías 41:10.',
              language,
            )}
          </small>
        </p>
      </section>

      <section className="portfolio-resume" id="curriculo">
        <div className="portfolio-section-heading">
          <div>
            <span className="portfolio-eyebrow">{t('Perfil', language)}</span>
            <h2>{t('Currículo', language)}</h2>
          </div>
        </div>
        <div className="resume-grid">
          <article className="resume-card">
            <h3>{t('Formação', language)}</h3>
            <p>
              <strong>{t('Bacharelado em Ciência da Computação', language)}</strong>
            </p>
            <p>{t('Universidade Federal de Minas Gerais (UFMG)', language)}</p>
          </article>
          <article className="resume-card">
            <h3>{t('Conhecimentos', language)}</h3>
            <p>
              <strong>{t('Engenharia de software', language)}</strong>
            </p>
            <p>
              {t(
                'Algoritmos, estruturas de dados, arquitetura de software, APIs, bancos de dados, testes e segurança.',
                language,
              )}
            </p>
            <p>
              <strong>{t('Inteligência artificial', language)}</strong>
            </p>
            <p>
              {t(
                'Python, matemática e estatística, análise de dados, machine learning, avaliação de modelos e IA generativa.',
                language,
              )}
            </p>
          </article>
          <article className="resume-card">
            <h3>{t('Ferramentas essenciais', language)}</h3>
            <p>{t('Ferramentas que uso no desenvolvimento:', language)}</p>
            <ul className="resume-tools">
              <li>VS Code</li>
              <li>{t('Git e GitHub', language)}</li>
              <li>{t('JavaScript, React e Vite', language)}</li>
              <li>GitHub Copilot</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="portfolio-publications" aria-labelledby="publications-title">
        <div className="portfolio-section-heading">
          <div>
            <span className="portfolio-eyebrow">{t('Pesquisa', language)}</span>
            <h2 id="publications-title">{t('Artigos científicos', language)}</h2>
          </div>
        </div>
        <div className="publications-empty">
          {t('Área para artigos, pesquisas e trabalhos acadêmicos.', language)}
        </div>
      </section>

      {categorias.map((c) => (
        <section className="categoria home-categoria" key={c.nome}>
          <h2>{t(c.nome, language)}</h2>
          <div className="cartoes">
            {c.itens
              .filter(([rota]) => rota !== 'ufmg')
              .map(([rota, titulo]) => (
                <Link className="cartao" to={'/' + rota} key={rota}>
                  <span className="cartao-icone" aria-hidden="true">
                    {titulo.charAt(0)}
                  </span>
                  <span className="cartao-texto">
                    <b>{t(titulo, language)}</b>
                  </span>
                  <span className="cartao-seta" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </>
  )
}
