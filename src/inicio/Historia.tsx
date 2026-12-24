import { useEffect, useRef, useState } from 'react'
import { perfil } from '../dados/perfil'
import { projeto } from '../dados/projetos'
import { cenas } from './cenas'
import { criarPalco } from './palco'

/** Abertura e história: o texto corre com a página e o palco, fixo por trás, muda de desenho a cada passo. */
export function Historia() {
  const [passo, setPasso] = useState(0)
  const tela = useRef<HTMLCanvasElement>(null)
  const moldura = useRef<HTMLDivElement>(null)
  const palco = useRef<ReturnType<typeof criarPalco>>(null)
  const apresenta = useRef<HTMLDivElement>(null)
  const convite = useRef<HTMLParagraphElement>(null)
  const passos = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const p = criarPalco(tela.current!, () => moldura.current!.getBoundingClientRect(), () => [apresenta.current!.offsetTop + apresenta.current!.offsetHeight, convite.current!.offsetTop + parseFloat(getComputedStyle(convite.current!).paddingTop)], cenas.map((x) => x.linha), matchMedia('(prefers-reduced-motion: reduce)').matches)
    palco.current = p
    // Muda de passo quando o texto dele cruza a linha de leitura: a meio do ecrã, ou mais abaixo no telemóvel.
    const largo = matchMedia('(min-width: 56rem)')
    let vigia: IntersectionObserver
    const vigiar = () => {
      vigia?.disconnect()
      vigia = new IntersectionObserver(() => {
        // Conta pela posição, e não pelo último a entrar: um salto para o fundo da página não passa pelos passos.
        const leitura = innerHeight * (largo.matches ? 0.5 : 0.68)
        setPasso(Math.max(0, passos.current.findLastIndex((el) => el!.getBoundingClientRect().top <= leitura)))
      }, { rootMargin: largo.matches ? '-50% 0px -50% 0px' : '-68% 0px -32% 0px' })
      passos.current.forEach((el) => el && vigia.observe(el))
    }
    vigiar()
    largo.addEventListener('change', vigiar)
    return () => { p.fechar(); vigia.disconnect(); largo.removeEventListener('change', vigiar) }
  }, [])
  useEffect(() => { palco.current?.ir(passo) }, [passo])

  return (
    <div className={passo ? 'historia a-contar' : 'historia'}>
      <div className="palco">
        <div className="palco-fundo" />
        <canvas ref={tela} aria-hidden="true" />
        <div className="moldura" ref={moldura} aria-hidden="true">
          {cenas.map((x, i) => <svg key={x.slug} viewBox="0 0 600 460" className={passo === i + 1 ? 'viva' : undefined}>{x.desenho}</svg>)}
        </div>
        <nav className="marcas" aria-label="Passos da história">
          {cenas.map((x, i) => <a key={x.slug} href={`#passo-${x.slug}`} aria-label={`Passo ${i + 1}: ${x.titulo}`} aria-current={passo === i + 1 ? 'step' : undefined}><i /></a>)}
        </nav>
      </div>

      <header className="abertura" data-passo={0} ref={(el) => { passos.current[0] = el }}>
        <nav aria-label="Principal">
          <a href="#projetos">Projetos</a>
          <a href="#percurso">Percurso</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <h1>{perfil.nome}</h1>
        <div className="apresenta" ref={apresenta}>
          <p>Analista de dados. Construo ferramentas internas que poupam trabalho manual às equipas.</p>
          <div>
            <a className="bt-claro" href="#passo-crm">Seguir uma encomenda</a>
            <a className="bt-linha" href="#projetos">Ver as dez ferramentas</a>
          </div>
        </div>
        <p className="convite" ref={convite}>Uma encomenda atravessa a empresa. Em cada passo há um problema, e uma ferramenta que fiz para o resolver.</p>
      </header>

      <section aria-label="Uma encomenda, dez ferramentas" className="passos">
        {cenas.map((x, i) => {
          const p = projeto(x.slug)
          return (
            <article key={x.slug} id={`passo-${x.slug}`} data-passo={i + 1} ref={(el) => { passos.current[i + 1] = el }}>
              <div>
                <h2>{x.titulo}</h2>
                <p>{p.resumo}</p>
                <a className="bt-claro" href={`/projetos/${x.slug}/`}>Abrir {p.nome}</a>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}
