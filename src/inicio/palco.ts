/**
 * A linha da página inicial. Na abertura é um fio entre muitos, que entram emaranhados e saem alinhados.
 * Em cada passo da história, esse fio transforma-se no desenho da ferramenta.
 */
export type Ponto = [x: number, y: number]
export const CENA = { largura: 600, altura: 460 }
const N = 280
const FIOS = 46
const FIO = 19 // O fio que é a encomenda.

const suave = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x) }
const saida = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 4)

/** Faixa vertical que os fios podem ocupar. */
export interface Faixa { centro: number; meia: number }

/** Posição de um fio: `u` vai de 0 (esquerda, emaranhado) a 1 (direita, em ordem). */
export function fio(j: number, u: number, t: number, larg: number, { centro, meia }: Faixa, foco = { u: 0, forca: 0 }): Ponto {
  const a = j * 1.713, b = j * 0.937 + 2.1
  const nó = Math.sin(u * 5.1 + a + t * 0.16) * 0.5 + Math.sin(u * 9.7 - b * 1.9 + t * 0.11) * 0.3 + Math.sin(u * 15.3 + a * 2.3 - t * 0.2) * 0.13
  const solto = centro + nó * meia * 1.07
  const alinhado = centro + (j / ((FIOS - 1) / 2) - 1) * meia * 0.86
  // Onde o rato passa, os fios alinham-se.
  const perto = foco.forca * Math.exp(-(((u - foco.u) / 0.13) ** 2))
  const ordem = Math.max(perto, suave((u - 0.2 - (j % 7) * 0.012) / 0.42))
  return [-0.03 * larg + u * 1.06 * larg, solto + (alinhado - solto) * ordem]
}

/** Lê um caminho SVG e devolve pontos igualmente espaçados. */
function amostrar(d: string): Ponto[] {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  p.setAttribute('d', d)
  const total = p.getTotalLength()
  return Array.from({ length: N }, (_, i) => { const q = p.getPointAtLength((total * i) / (N - 1)); return [q.x, q.y] })
}

export function criarPalco(tela: HTMLCanvasElement, moldura: () => DOMRect, livre: () => [topo: number, fundo: number], caminhos: string[], parado: boolean) {
  const c = tela.getContext('2d')!
  const formas = caminhos.map(amostrar)
  let larg = 0, alt = 0, estreito = false, faixa: Faixa = { centro: 0, meia: 0 }
  let passo = 0, visivel = true, pedido = 0
  let atual: Ponto[] = [], partida: Ponto[] = [], inicio = -1e9
  const zero = performance.now()
  const foco = { u: 0, forca: 0 }, rato = { u: 0, forca: 0 }

  const alvo = (i: number, t: number, m: { x: number; y: number; e: number }): Ponto => {
    if (passo === 0) return fio(FIO, i / (N - 1), t, larg, faixa, foco)
    const p = formas[passo - 1]![i]!
    return [m.x + p[0] * m.e, m.y + p[1] * m.e]
  }
  const traco = (pts: Ponto[]) => {
    c.beginPath()
    pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])))
    c.stroke()
  }

  let presenca = 1 // Dos outros fios: 1 na abertura, 0 na história.
  function desenhar(agora: number) {
    pedido = 0
    const t = parado ? 8 : (agora - zero) / 1000 + 8
    const r = moldura(), base = tela.getBoundingClientRect()
    const m = { x: r.left - base.left, y: r.top - base.top, e: r.width / CENA.largura }
    c.clearRect(0, 0, larg, alt)
    c.lineJoin = c.lineCap = 'round'

    foco.u += (rato.u - foco.u) * 0.12
    foco.forca += (rato.forca - foco.forca) * 0.06
    const destino = passo === 0 ? 1 : 0
    presenca = parado ? destino : presenca + (destino - presenca) * 0.09
    if (presenca > 0.01) {
      const abre = parado ? 1 : saida((agora - zero) / 2200)
      c.lineWidth = 1.1
      const passos = estreito ? 70 : 120
      for (let j = 0; j < FIOS; j++) {
        if (j === FIO) continue
        c.strokeStyle = `rgba(150, 205, 217, ${(0.2 + 0.32 * ((j * 7) % 10) / 10) * presenca})`
        c.beginPath()
        for (let i = 0; i <= passos * abre; i++) { const p = fio(j, i / passos, t, larg, faixa, foco); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]) }
        c.stroke()
      }
    }

    // Cada ponto parte um pouco depois do anterior: a linha move-se como um fio puxado, e não como um bloco.
    const passado = (agora - inicio) / 1000, dura = 0.95, atraso = 0.45
    for (let i = 0; i < N; i++) {
      const a = alvo(i, t, m), k = parado ? 1 : saida((passado - (i / N) * atraso) / dura)
      const d = partida[i] ?? a
      atual[i] = k >= 1 ? a : [d[0] + (a[0] - d[0]) * k, d[1] + (a[1] - d[1]) * k]
    }
    const abertura = parado ? 1 : saida((agora - zero - 250) / 2400)
    const mostrados = passo === 0 && inicio < 0 ? atual.slice(0, Math.max(2, Math.ceil(N * abertura))) : atual
    c.strokeStyle = '#ffb84d'
    c.lineWidth = estreito ? 3 : 4
    traco(mostrados)

    // A encomenda percorre o desenho depois de ele estar formado.
    const viagem = passo === 0 ? (parado ? 0.62 : ((t - 8) * 0.045 + 0.3) % 1) : parado ? 1 : suave((passado - 1) / 1.9)
    const q = atual[Math.min(mostrados.length - 1, Math.round(viagem * (N - 1)))]!
    c.fillStyle = '#062c37'; c.beginPath(); c.arc(q[0], q[1], estreito ? 8 : 10, 0, 7); c.fill()
    c.fillStyle = '#ffb84d'; c.beginPath(); c.arc(q[0], q[1], estreito ? 5 : 6.5, 0, 7); c.fill()

    if (!parado && visivel && (passo === 0 || passado < 3.2 || presenca > 0.01)) pedir()
  }
  const pedir = () => { if (!pedido) pedido = requestAnimationFrame(desenhar) }

  const medir = () => {
    const d = Math.min(devicePixelRatio || 1, 2)
    larg = tela.clientWidth; alt = tela.clientHeight; estreito = larg < 896
    tela.width = Math.round(larg * d); tela.height = Math.round(alt * d)
    c.setTransform(d, 0, 0, d, 0, 0)
    // Os fios ficam entre os botões e a frase de baixo, sem tapar texto em ecrãs baixos.
    const [topo, fundo] = livre()
    faixa = { centro: (topo + fundo) / 2, meia: Math.max(24, Math.min((fundo - topo) / 2 - 12, alt * 0.215)) }
    pedir()
  }
  const tamanho = new ResizeObserver(medir)
  tamanho.observe(tela)
  const vista = new IntersectionObserver(([e]) => { visivel = e!.isIntersecting; if (visivel) pedir() })
  vista.observe(tela)
  medir()
  let aberto = true
  document.fonts.ready.then(() => { if (aberto) medir() }) // A letra muda a altura do texto.
  const mover = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; if (rato.forca === 0) foco.u = e.clientX / larg; rato.u = e.clientX / larg; rato.forca = 0.92 }
  const sair = () => { rato.forca = 0 }
  if (!parado) { addEventListener('pointermove', mover, { passive: true }); document.documentElement.addEventListener('pointerleave', sair) }
  return {
    ir(novo: number) { if (novo === passo) return; partida = atual.map((p) => [...p] as Ponto); passo = novo; inicio = performance.now(); pedir() },
    fechar() { aberto = false; cancelAnimationFrame(pedido); removeEventListener('pointermove', mover); document.documentElement.removeEventListener('pointerleave', sair); tamanho.disconnect(); vista.disconnect() },
  }
}
