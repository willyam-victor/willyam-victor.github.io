import { useEffect, useState } from 'react'
import { projetos, type Projeto } from '../dados/projetos'

const imagens = (p: Projeto) => ({ larga: `/capturas/${p.slug}.webp`, estreita: `/capturas/${p.slug}-m.webp` })
const telemovel = '(max-width: 55.99rem)'

/** Os dez problemas e o ecrã da ferramenta que resolve o escolhido. Em ecrã estreito, o painel abre por baixo de cada linha. */
export function Problemas() {
  const [ativo, setAtivo] = useState(projetos[0]!.slug)
  const [escolheu, setEscolheu] = useState(false)

  // Depois de a página estar pronta, guarda as outras imagens para a troca ser imediata.
  useEffect(() => {
    if (matchMedia(telemovel).matches) return
    const t = setTimeout(() => projetos.slice(1).forEach((p) => { new Image().src = imagens(p).larga }), 1500)
    return () => clearTimeout(t)
  }, [])

  const escolher = (slug: Projeto['slug'], botao: HTMLElement) => {
    const antes = botao.getBoundingClientRect().top
    setAtivo(slug)
    setEscolheu(true)
    // No telemóvel fecha-se um painel acima: a linha tocada tem de ficar onde estava.
    requestAnimationFrame(() => {
      const salto = botao.getBoundingClientRect().top - antes
      if (Math.abs(salto) > 1) scrollBy({ top: salto, behavior: 'instant' })
    })
  }

  return (
    <ol className="in-problemas">
      {projetos.map((p) => {
        const aberto = p.slug === ativo
        const img = imagens(p)
        return (
          <li key={p.slug}>
            <button type="button" aria-expanded={aberto} aria-controls={`ferramenta-${p.slug}`} onClick={(e) => escolher(p.slug, e.currentTarget)}>
              <span>{p.problema}</span>
            </button>
            <div className="in-ferramenta" id={`ferramenta-${p.slug}`} hidden={!aberto}>
              {aberto && (
                <>
                  <div className="in-legenda">
                    <div>
                      <h3>{p.nome}</h3>
                      <p>{p.resumo}</p>
                    </div>
                    <a className="in-abrir" href={`/projetos/${p.slug}/`} aria-label={`Abrir a ferramenta: ${p.nome}`}>Abrir a ferramenta</a>
                  </div>
                  <a className={escolheu ? 'in-ecra troca' : 'in-ecra'} href={`/projetos/${p.slug}/`} tabIndex={-1} aria-hidden="true">
                    <picture>
                      <source media={telemovel} srcSet={img.estreita} width={750} height={1000} />
                      <img src={img.larga} width={1704} height={1065} alt="" fetchPriority="high" />
                    </picture>
                  </a>
                </>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
