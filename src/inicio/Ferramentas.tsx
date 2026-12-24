import { useState } from 'react'
import { projetos } from '../dados/projetos'

/** Índice das dez ferramentas. Passar o rato ou o foco mostra o ecrã verdadeiro; clicar abre a ferramenta. */
export function Ferramentas() {
  const [slug, setSlug] = useState(projetos[0]!.slug)
  const p = projetos.find((x) => x.slug === slug)!
  return (
    <div className="ferramentas">
      <ul>
        {projetos.map((x) => (
          <li key={x.slug} className={x.slug === slug ? 'atual' : undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setSlug(x.slug) }}>
            <img src={`/capturas/${x.slug}-m.webp`} width={750} height={1000} alt="" loading="lazy" decoding="async" />
            <div>
              <h3><a href={`/projetos/${x.slug}/`} onFocus={() => setSlug(x.slug)}>{x.nome}</a></h3>
              <p>{x.problema}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="montra" aria-hidden="true">
        <a href={`/projetos/${slug}/`} tabIndex={-1}><img key={slug} src={`/capturas/${slug}.webp`} width={1704} height={1065} alt="" decoding="async" /></a>
        <p><strong>{p.ferramenta}</strong>{p.resumo}</p>
      </div>
    </div>
  )
}
