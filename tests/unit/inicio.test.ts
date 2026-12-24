import { describe, expect, it } from 'vitest'
import { conclusao, explicar } from '../../src/inicio/variacao'

describe('conta da página inicial', () => {
  it('as parcelas somam sempre a diferença, ao cêntimo, e cabem na escala do gráfico', () => {
    for (let unidades = -20; unidades <= 20; unidades += 4) for (let preco = -15; preco <= 15; preco += 3) for (let desconto = 0; desconto <= 40; desconto += 5) {
      const r = explicar({ unidades, preco, desconto })
      expect(Math.round((r.volume + r.preco + r.desconto) * 100)).toBe(Math.round(r.total * 100))
      expect(r.antes).toBe(19000)
      for (const p of r.parcelas) { expect(Math.max(p.de, p.ate)).toBeLessThan(32000); expect(Math.min(p.de, p.ate)).toBeGreaterThanOrEqual(0) }
    }
  })
  it('a frase diz o sentido e a causa principal', () => {
    expect(conclusao({ unidades: 0, preco: 0, desconto: 5 })).toBe('Nada mudou: as vendas são iguais às do ano passado.')
    expect(conclusao({ unidades: 10, preco: 0, desconto: 5 }).replace(/\s/g, ' ')).toBe('As vendas subiram 1 900 €. O que mais pesou foi vender mais unidades, com 1 900 €.')
    expect(conclusao({ unidades: 12, preco: 4, desconto: 20 })).toContain('dar mais desconto tirou')
  })
})
