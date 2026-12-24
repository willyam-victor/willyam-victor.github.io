import { useState } from 'react'
import { numero } from '../comum/ui'
import { ANTES, conclusao, explicar, type Mudanca } from './variacao'

const inicial: Mudanca = { unidades: 12, preco: 4, desconto: 20 }
const comSinal = (v: number, sufixo: string) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${numero(Math.abs(v))}${sufixo}`

/** Pequena versão da conta "O que explica a variação" da ferramenta de análise de vendas. */
export function Conta() {
  const [m, setM] = useState(inicial)
  const r = explicar(m)
  const topo = 32_000 // Acima do maior valor possível, para as barras não mudarem de escala enquanto se arrasta.
  const pct = (v: number) => `${(v / topo) * 100}%`
  const controlos = [
    { id: 'unidades', nome: 'Unidades vendidas', min: -20, max: 20, texto: comSinal(m.unidades, '%') },
    { id: 'preco', nome: 'Preço de tabela', min: -15, max: 15, texto: comSinal(m.preco, '%') },
    { id: 'desconto', nome: 'Desconto dado', min: 0, max: 40, texto: `${numero(m.desconto)}%` },
  ] as const
  return (
    <div className="in-conta">
      <div className="in-controlos">
        {controlos.map((c) => (
          <div key={c.id}>
            <label htmlFor={`conta-${c.id}`}>{c.nome}</label>
            <output htmlFor={`conta-${c.id}`}>{c.texto}</output>
            <input id={`conta-${c.id}`} type="range" min={c.min} max={c.max} value={m[c.id]} aria-valuetext={c.texto} onChange={(e) => setM({ ...m, [c.id]: Number(e.target.value) })} />
          </div>
        ))}
        <p>No ano passado: {numero(ANTES.unidades)} unidades a {numero(ANTES.preco)} €, com {ANTES.desconto}% de desconto. Exemplo fictício.</p>
      </div>
      <div className="in-resultado">
        <p className="in-conclusao" aria-live="polite">{conclusao(m)}</p>
        <dl className="in-cascata">
          {r.parcelas.map((p) => {
            const total = p.id === 'antes' || p.id === 'depois'
            const tipo = total ? 'total' : p.valor < 0 ? 'desce' : 'sobe'
            return (
              <div key={p.id}>
                <dt>{p.nome}</dt>
                <dd>
                  <i className={tipo} style={{ left: pct(Math.min(p.de, p.ate)), width: pct(Math.abs(p.ate - p.de)) }} />
                  <span style={{ left: pct(Math.max(p.de, p.ate)) }}>{total ? `${numero(p.valor)} €` : comSinal(Math.round(p.valor), ' €')}</span>
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </div>
  )
}
