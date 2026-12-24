import type { CSSProperties, ReactNode } from 'react'
import type { Slug } from '../dados/projetos'

/** Cada cena é desenhada em 600 x 460. A linha da encomenda passa por baixo destes elementos. */
export interface Cena { slug: Slug; titulo: string; linha: string; desenho: ReactNode }

/** Elemento que entra em cena, pela ordem `n`. */
const E = ({ n, children }: { n: number; children: ReactNode }) => <g className="e" style={{ '--n': n } as CSSProperties}>{children}</g>
const T = ({ x, y, c = '', a = 'start', children }: { x: number; y: number; c?: string; a?: 'start' | 'middle' | 'end'; children: ReactNode }) => <text x={x} y={y} className={c} textAnchor={a}>{children}</text>
const Caixa = ({ x, y, l, a, c = '', r = 9 }: { x: number; y: number; l: number; a: number; c?: string; r?: number }) => <rect x={x} y={y} width={l} height={a} rx={r} className={`cx ${c}`} />

/* Mapa: posições reais, projetadas de longitude e latitude. */
const lugar = (lon: number, lat: number): [number, number] => [115 + (lon + 9) * 0.765 * 760, (40.5 - lat) * 760]
const paragens: [string, number, number, 'e' | 'd'][] = [
  ['Coimbra', -8.43, 40.21, 'd'], ['Cantanhede', -8.59, 40.35, 'd'], ['Mira', -8.74, 40.43, 'd'], ['Figueira da Foz', -8.86, 40.15, 'e'],
  ['Montemor', -8.68, 40.17, 'd'], ['Soure', -8.63, 40.06, 'd'], ['Pombal', -8.63, 39.92, 'd'], ['Condeixa', -8.5, 40.11, 'd'],
]
const costa = [[-8.76, 40.56], [-8.8, 40.42], [-8.86, 40.24], [-8.905, 40.19], [-8.865, 40.14], [-8.9, 40.02], [-8.97, 39.86]].map(([a, b]) => lugar(a!, b!).map((v) => v.toFixed(0)).join(' '))
const volta = [...paragens, paragens[0]!].map(([, lon, lat]) => lugar(lon, lat).map((v) => v.toFixed(1)).join(' '))

/* Vendas de janeiro a novembro, em milhares de euros: os mesmos valores do painel. */
const vendas = [539, 530, 557, 580, 592, 597, 546, 519, 531, 524, 596], homologo = [521, 502, 533, 557, 596, 608, 554, 524, 562, 568, 606]
const curva = (v: number[]) => v.map((y, i) => `${i ? 'L' : 'M'}${40 + i * 48} ${(330 - (y - 490) * 2.15).toFixed(0)}`).join(' ')

const turnos = [['Marta', 'M.TTF'], ['Rui', '.FF.M'], ['Inês', 'TT.MM'], ['Paulo', 'F.MMT'], ['Carla', 'MMTF.']] as const
const escolhidos = [0, 2, 1, 4, 3]
const celula = (dia: number, linha: number): [number, number] => [140 + dia * 94, 92 + linha * 68]

export const cenas: Cena[] = [
  {
    slug: 'crm', titulo: 'Um cliente aceita a proposta',
    linha: 'M75 372 L75 318 Q75 290 103 290 L225 290 L225 233 Q225 205 253 205 L375 205 L375 140 Q375 112 403 112 L525 112',
    desenho: <>
      {['Contacto', 'Proposta', 'Negociação', 'Ganha'].map((n, i) => <E key={n} n={i}><Caixa x={4 + i * 150} y={22} l={142} a={424} c="fundo" /><T x={75 + i * 150} y={54} c="s" a="middle">{n}</T></E>)}
      {[[0, 88, 3], [0, 158, 3], [1, 88, 4], [1, 370, 4], [2, 300, 5], [2, 370, 5], [0, 228, 3]].map(([k, y, n], i) => <E key={i} n={n!}><Caixa x={16 + k! * 150} y={y!} l={118} a={56} c="calma" /></E>)}
      {[[0, 344], [1, 262], [2, 177]].map(([k, y], i) => <E key={i} n={4 + i}><Caixa x={16 + k! * 150} y={y!} l={118} a={56} /><rect x={30 + k! * 150} y={y! + 17} width="62" height="7" rx="3.5" className="risco" /><rect x={30 + k! * 150} y={y! + 32} width="40" height="7" rx="3.5" className="risco f" /></E>)}
      <E n={8}><Caixa x={466} y={82} l={118} a={78} c="cheia" /><T x={525} y={115} c="escuro" a="middle">Lavandaria</T><T x={525} y={142} c="escuro b" a="middle">2 850 €</T></E>
    </>,
  },
  {
    slug: 'excel', titulo: 'O mesmo cliente aparece três vezes na lista',
    linha: 'M130 86 L258 86 C330 86 300 230 372 230 L480 230',
    desenho: <>
      <path d="M258 230 L372 230 M258 374 C330 374 300 230 372 230" className="ramo" />
      {[['LAV RIBASSOL LDA', '239 555 010', 48], ['Lavandaria Ribasol', '+351239555010', 192], ['lavandaria ribassol,lda', '239-555-010', 336]].map(([a, b, y], i) => <E key={a} n={i}><Caixa x={6} y={y as number} l={252} a={76} /><T x={22} y={(y as number) + 32}>{a}</T><T x={22} y={(y as number) + 58} c="s">{b}</T></E>)}
      <E n={5}><Caixa x={352} y={170} l={242} a={120} c="cheia" /><T x={370} y={205} c="escuro b">Lavandaria</T><T x={370} y={231} c="escuro b">Ribassol, Lda</T><T x={370} y={265} c="escuro">239 555 010</T></E>
      <E n={7}><T x={473} y={326} c="s" a="middle">Uma ficha, dados corrigidos</T></E>
    </>,
  },
  {
    slug: 'aprovacoes', titulo: 'A compra passa do limite e precisa de um sim',
    linha: 'M170 48 L170 226 Q170 240 184 240 L436 240 Q450 240 450 254 L450 402',
    desenho: <>
      <path d="M170 240 L170 402" className="ramo tracejado" />
      <E n={0}><Caixa x={70} y={22} l={200} a={52} r={26} /><T x={170} y={55} a="middle">Pedido de compra</T></E>
      <E n={1}><Caixa x={60} y={112} l={220} a={70} c="feito" /><T x={76} y={142}>Superior direto</T><T x={76} y={168} c="ganho">Aprovado</T></E>
      <E n={2}><Caixa x={60} y={210} l={220} a={62} c="pergunta" /><T x={170} y={248} a="middle">Acima de 2 000 €?</T></E>
      <E n={3}><T x={322} y={228} c="s" a="middle">Sim</T><T x={184} y={312} c="s">Não</T></E>
      <E n={4}><Caixa x={340} y={290} l={220} a={70} c="cheia" /><T x={356} y={320} c="escuro b">Administração</T><T x={356} y={346} c="escuro">Decide em 3 dias</T></E>
      <E n={6}><Caixa x={350} y={394} l={200} a={52} r={26} /><T x={450} y={427} a="middle">Encomendar</T></E>
      <E n={6}><Caixa x={90} y={394} l={160} a={52} r={26} c="calma" /><T x={170} y={427} c="s" a="middle">Encomendar</T></E>
    </>,
  },
  {
    slug: 'stock', titulo: 'O stock chega ao ponto de encomenda',
    linha: 'M28 118 L62 150 L96 168 L130 215 L164 246 L198 300 L198 104 L232 142 L266 158 L300 206 L334 232 L368 290 L368 110 L402 150 L436 178 L470 222 L504 262',
    desenho: <>
      <E n={0}><path d="M28 40 L28 392 L580 392" className="eixo" /><T x={28} y={426} c="s">outubro</T><T x={368} y={426} c="s" a="middle">novembro</T><T x={580} y={426} c="s" a="end">dezembro</T></E>
      <E n={2}><path d="M28 262 L580 262" className="limite" /><T x={40} y={350} c="s">Abaixo desta linha, encomendar</T></E>
      <E n={4}><path d="M504 262 L580 306 L580 372 Z" className="faixa" /></E>
      <E n={5}><Caixa x={390} y={48} l={190} a={78} c="cheia" /><T x={406} y={80} c="escuro b">Encomendar hoje</T><T x={406} y={107} c="escuro">115 unidades</T><path d="M504 126 L504 246" className="guia" /></E>
    </>,
  },
  {
    slug: 'escalas', titulo: 'Alguém tem de estar no armazém para a preparar',
    linha: `M${escolhidos.map((l, d) => celula(d, l).join(' ')).join(' L')}`,
    desenho: <>
      <E n={0}>{['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map((d, i) => <T key={d} x={140 + i * 94} y={42} c="s" a="middle">{d}</T>)}</E>
      {turnos.map(([nome, dias], l) => (
        <E key={nome} n={l + 1}>
          <T x={6} y={98 + l * 68}>{nome}</T>
          {[...dias].map((t, d) => { const [x, y] = celula(d, l), sim = escolhidos[d] === l; return t === '.' ? <circle key={d} cx={x} cy={y} r="3" className="folga" /> : <g key={d}><Caixa x={x - 40} y={y - 25} l={80} a={50} c={sim ? 'cheia' : 'calma'} /><T x={x} y={y + 7} c={sim ? 'escuro b' : 's'} a="middle">{{ M: 'Manhã', T: 'Tarde', F: 'Fecho' }[t]}</T></g> })}
        </E>
      ))}
      <E n={7}><T x={6} y={440} c="s">Turnos cobertos e 11 horas de descanso entre dias</T></E>
    </>,
  },
  {
    slug: 'rotas', titulo: 'A carrinha sai com sete entregas',
    linha: `M${volta.join(' L')}`,
    desenho: <>
      <E n={0}>{[0, -9, -21, -36].map((x, i) => <path key={x} d={`M${costa.join(' L')}`} transform={`translate(${x} 0)`} className="costa" opacity={1 - i * 0.23} />)}<T x={18} y={330} c="s">Atlântico</T></E>
      {paragens.map(([nome, lon, lat, lado], i) => { const [x, y] = lugar(lon, lat); return <E key={nome} n={1 + i}><circle cx={x} cy={y} r={i ? 14 : 17} className={i ? 'paragem' : 'armazem'} /><T x={x} y={y + 6} c={i ? 'num' : 'num escuro'} a="middle">{i || 'A'}</T><T x={lado === 'e' ? x - 24 : x + 24} y={y + 6} a={lado === 'e' ? 'end' : 'start'} c="halo">{nome}</T></E> })}
      <E n={9}><Caixa x={428} y={346} l={166} a={78} c="cheia" /><T x={444} y={378} c="escuro b">Todas a horas</T><T x={444} y={405} c="escuro">sem voltar atrás</T></E>
    </>,
  },
  {
    slug: 'saft', titulo: 'Falta um número na série de faturas',
    linha: 'M70 92 L524 92 Q554 92 554 122 L554 200 Q554 230 524 230 L76 230 Q46 230 46 260 L46 338 Q46 368 76 368 L540 368',
    desenho: <>
      {Array.from({ length: 12 }, (_, i) => {
        const l = Math.floor(i / 4), k = l === 1 ? 3 - (i % 4) : i % 4, x = 22 + k * 142, y = 60 + l * 138, falta = i === 6
        return <E key={i} n={i * 0.6}><Caixa x={x} y={y} l={128} a={64} c={falta ? 'falta' : ''} /><T x={x + 64} y={y + 40} c={falta ? 'perda b' : ''} a="middle">{falta ? 'falta' : `FT ${1035 + i}`}</T></E>
      })}
      <E n={9}><T x={300} y={164} c="perda" a="middle">A FT 1041 não está no ficheiro</T></E>
      <E n={10}><T x={22} y={444} c="s">Os totais, o IVA e os NIF também são conferidos</T></E>
    </>,
  },
  {
    slug: 'conciliacao', titulo: 'Um pagamento liquida três documentos',
    linha: 'M120 230 L286 230 Q306 230 306 210 L306 106 Q306 86 326 86 L470 86',
    desenho: <>
      <path d="M306 230 L380 230 M306 230 L306 354 Q306 374 326 374 L380 374" className="ramo" />
      <E n={0}><T x={6} y={148} c="s">No banco</T><Caixa x={6} y={166} l={236} a={128} c="cheia" /><T x={24} y={202} c="escuro">Transferência</T><T x={24} y={228} c="escuro">1 de novembro</T><T x={24} y={272} c="escuro g">1 994,65 €</T></E>
      <E n={2}><T x={352} y={30} c="s">Nas contas</T></E>
      {[['Fatura 1958', '1 569,00 €', 48], ['Fatura 1957', '456,00 €', 192], ['Nota de crédito 97', '−30,35 €', 336]].map(([a, b, y], i) => <E key={a} n={3 + i}><Caixa x={352} y={y as number} l={242} a={76} /><T x={368} y={(y as number) + 32} c="s">{a}</T><T x={368} y={(y as number) + 60} c="b">{b}</T></E>)}
      <E n={7}><T x={6} y={334} c="ganho">Bate certo ao cêntimo</T></E>
    </>,
  },
  {
    slug: 'garantias', titulo: 'Meses depois, uma mota volta à oficina',
    linha: 'M44 52 L44 414',
    desenho: <>
      {[['A mota entra na oficina', 'Bomba de travão, 12 663 km', 52], ['As regras são verificadas', 'Prazo, revisões e quilómetros', 172], ['A marca decide', 'Prazo contado em dias úteis', 292], ['A oficina recupera', '187,20 € de 244,20 €', 412]].map(([a, b, y], i) => (
        <E key={a} n={i * 2}><circle cx={44} cy={y as number} r="13" className={i === 3 ? 'armazem' : 'paragem'} /><T x={86} y={(y as number) + 2} c="b">{a}</T><T x={86} y={(y as number) + 30} c={i === 3 ? 'ganho' : 's'}>{b}</T></E>
      ))}
      <E n={5}><Caixa x={436} y={150} l={150} a={190} c="papel" /><T x={452} y={186} c="escuro b">Processo</T>{[208, 226, 244, 262, 280].map((y, i) => <rect key={y} x={452} y={y} width={[112, 96, 118, 72, 104][i]} height="6" rx="3" className="tinta" />)}<T x={570} y={324} c="escuro b" a="end">PDF</T></E>
    </>,
  },
  {
    slug: 'vendas', titulo: 'No fim do ano, as vendas mudaram. Porquê?',
    linha: curva(vendas),
    desenho: <>
      <E n={0}><path d="M40 60 L40 372 L560 372" className="eixo" /><T x={40} y={406} c="s">janeiro</T><T x={520} y={406} c="s" a="end">novembro</T></E>
      <E n={2}><path d={curva(homologo)} className="homologo" /><T x={64} y={60} c="s">A tracejado, o ano anterior</T></E>
      <E n={6}><Caixa x={318} y={300} l={222} a={58} c="cheia" /><T x={334} y={337} c="escuro b">Coimbra −22,4%</T><path d="M448 300 L448 262" className="guia" /></E>
    </>,
  },
]
