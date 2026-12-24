import { StrictMode, useLayoutEffect, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import '../estilo/base.css'
import './inicio.css'
import { perfil } from '../dados/perfil'
import { competencias, percurso, ultimaFuncao } from '../dados/percurso'
import { projetos, type Area } from '../dados/projetos'
import { Conta } from './Conta'
import { Problemas } from './Problemas'

const anos = [2021, 2022, 2023, 2024, 2025, 2026]
const areas: Area[] = ['Dados', 'Gestão e processos', 'Finanças', 'Operações']

function Inicio() {
  // Quem vem de um projeto por /#percurso chega antes de a secção existir: o salto é feito aqui.
  useLayoutEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])
  const contactos = [
    perfil.email && { href: `mailto:${perfil.email}`, nome: perfil.email },
    perfil.linkedin && { href: perfil.linkedin, nome: 'LinkedIn' },
    { href: perfil.github, nome: 'GitHub' },
  ].filter((x) => !!x)
  return (
    <>
      <header className="in-abertura">
        <div className="largura">
          <div className="in-nome">
            <h1>{perfil.nome}</h1>
            <nav aria-label="Principal">
              <a href="#projetos">Projetos</a>
              <a href="#percurso">Percurso</a>
              <a href="#contacto">Contacto</a>
            </nav>
          </div>
          <p className="in-funcao">Analista de dados. Construo ferramentas internas que poupam trabalho manual às equipas.</p>
          <section aria-labelledby="t-problemas">
            <h2 id="t-problemas">Que problema tem a sua empresa?</h2>
            <Problemas />
          </section>
        </div>
      </header>

      <main>
        <section className="largura in-explica" aria-labelledby="t-conta">
          <div>
            <h2 id="t-conta">As vendas mudaram. Porquê?</h2>
            <p>Mexa nos valores e veja o que cada um pesou no resultado. É a mesma conta que a ferramenta de <a href="/projetos/vendas/">análise de vendas</a> faz com 505 mil registos.</p>
          </div>
          <Conta />
        </section>

        <section className="in-indice" id="projetos" aria-labelledby="t-projetos">
          <div className="largura">
            <h2 id="t-projetos">Dez projetos para experimentar</h2>
            <p>Funcionam no navegador, sem registo e com dados fictícios. Cada página explica as decisões técnicas e os limites.</p>
            {areas.map((area) => (
              <section key={area} aria-labelledby={`a-${area}`}>
                <h3 id={`a-${area}`}>{area}</h3>
                <ul>
                  {projetos.filter((p) => p.area === area).map((p) => (
                    <li key={p.slug}>
                      <h4><a href={`/projetos/${p.slug}/`}>{p.nome}</a></h4>
                      <p>{p.resumo}</p>
                      <p className="in-tecnica">{p.ferramenta}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="largura in-percurso" id="percurso" aria-labelledby="t-percurso">
          <h2 id="t-percurso">De assistente administrativo a analista de dados</h2>
          <p>Foi este o caminho na Newvia Bajaj, entre fevereiro e novembro de 2026.</p>
          <dl className="in-feito">
            {ultimaFuncao.map((f) => <div key={f.titulo}><dt>{f.titulo}</dt><dd>{f.texto}</dd></div>)}
          </dl>
          <div className="in-cronologia">
            <div className="in-anos" aria-hidden="true">{anos.map((a) => <span key={a}>{a}</span>)}</div>
            <ol>
              {percurso.map((e) => (
                <li key={e.onde}>
                  <div><h3>{e.funcao}</h3><p>{e.onde}, {e.quando}</p></div>
                  <div className="in-pista" aria-hidden="true"><i className={e.soAno ? 'so-ano' : undefined} style={{ '--de': (e.de - 2021) / 6, '--dura': (e.ate - e.de) / 6 } as CSSProperties} /></div>
                </li>
              ))}
            </ol>
            <p>Barra tracejada: só o ano é conhecido, não o mês. O ensino secundário (ensino médio, Brasil) terminou em 2019.</p>
          </div>
        </section>

        <section className="largura in-comp" aria-labelledby="t-comp">
          <h2 id="t-comp">O que sei usar</h2>
          <div>{competencias.map((c) => <div key={c.area}><h3>{c.area}</h3><ul>{c.itens.map((i) => <li key={i}>{i}</li>)}</ul></div>)}</div>
        </section>
      </main>

      <footer className="in-fecho" id="contacto">
        <div className="largura">
          <h2>Procuro trabalho em Portugal</h2>
          <p>Nas áreas administrativa, operacional, de dados e de tecnologia. Figueira da Foz, Coimbra, Porto e Lisboa, com disponibilidade para mudar de cidade.</p>
          <div className="in-contactos">{contactos.map((c) => <a key={c.nome} href={c.href}>{c.nome}</a>)}</div>
          <p className="in-codigo"><a href={perfil.repositorio}>Código deste site</a></p>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('raiz')!).render(<StrictMode><Inicio /></StrictMode>)
