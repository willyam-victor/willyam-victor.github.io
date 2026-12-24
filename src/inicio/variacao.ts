import { decompor } from '../projetos/vendas/nucleo/decomposicao'

/** Um artigo no ano passado. Este ano muda com o que a pessoa escolher. */
export const ANTES = { unidades: 1000, preco: 20, desconto: 5 }
export interface Mudanca { unidades: number; preco: number; desconto: number }
export interface Parcela { id: 'antes' | 'volume' | 'preco' | 'desconto' | 'depois'; nome: string; valor: number; de: number; ate: number }

/** Usa a mesma conta da ferramenta de análise de vendas. Valores em euros. */
export function explicar(m: Mudanca) {
  const q1 = Math.round(ANTES.unidades * (1 + m.unidades / 100)), g1 = ANTES.preco * (1 + m.preco / 100)
  const b0 = ANTES.unidades * ANTES.preco, b1 = q1 * g1
  const r = decompor([{ loja_id: 1, produto_id: 1, q0: ANTES.unidades, q1, b0, b1, l0: b0 * (1 - ANTES.desconto / 100), l1: b1 * (1 - m.desconto / 100), c0: 0, c1: 0 }], false)
  const antes = r.antes / 100, depois = r.depois / 100
  const [volume, preco, desconto] = [(r.efeitos.volume + r.efeitos.mix) / 100, r.efeitos.preco / 100, r.efeitos.desconto / 100]
  const parcelas: Parcela[] = [
    { id: 'antes', nome: 'Ano passado', valor: antes, de: 0, ate: antes },
    { id: 'volume', nome: 'Unidades', valor: volume, de: antes, ate: antes + volume },
    { id: 'preco', nome: 'Preço', valor: preco, de: antes + volume, ate: antes + volume + preco },
    { id: 'desconto', nome: 'Desconto', valor: desconto, de: antes + volume + preco, ate: depois },
    { id: 'depois', nome: 'Este ano', valor: depois, de: 0, ate: depois },
  ]
  return { antes, depois, total: r.total / 100, volume, preco, desconto, parcelas }
}

const eur = (v: number) => `${Math.abs(Math.round(v)).toLocaleString('pt-PT', { useGrouping: 'always' as unknown as boolean })} €`

/** A conclusão em uma frase, como se escreveria num relatório. */
export function conclusao(m: Mudanca): string {
  const r = explicar(m)
  const partes = [
    { v: r.volume, sobe: 'vender mais unidades', desce: 'vender menos unidades' },
    { v: r.preco, sobe: 'subir o preço', desce: 'baixar o preço' },
    { v: r.desconto, sobe: 'dar menos desconto', desce: 'dar mais desconto' },
  ].filter((p) => Math.abs(Math.round(p.v)) > 0)
  if (!partes.length) return 'Nada mudou: as vendas são iguais às do ano passado.'
  const nome = (p: (typeof partes)[number]) => (p.v > 0 ? p.sobe : p.desce)
  const maior = (sinal: 1 | -1) => partes.filter((p) => Math.sign(p.v) === sinal).sort((a, b) => Math.abs(b.v) - Math.abs(a.v))[0]
  const [ganho, perda] = [maior(1), maior(-1)]
  const total = Math.round(r.total)
  const inicio = total === 0 ? 'As vendas ficaram iguais' : `As vendas ${total > 0 ? 'subiram' : 'desceram'} ${eur(total)}`
  if (ganho && perda) return `${inicio}: ${nome(ganho)} deu mais ${eur(ganho.v)}, mas ${nome(perda)} tirou ${eur(perda.v)}.`
  const so = (ganho ?? perda)!
  return `${inicio}. O que mais pesou foi ${nome(so)}, com ${eur(so.v)}.`
}
