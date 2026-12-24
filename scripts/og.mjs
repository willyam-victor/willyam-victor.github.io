// Gera public/og.png, a imagem que o LinkedIn mostra ao partilhar o site. Uso: node scripts/og.mjs
import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { fio } from '../src/inicio/palco.ts'

const b64 = (f) => readFileSync(f).toString('base64')
const letra = b64('node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2')
const linha = (j) => Array.from({ length: 241 }, (_, i) => fio(j, i / 240, 8, 1200, { centro: 428, meia: 126 }).map((v) => v.toFixed(1)).join(',')).join(' ')
const fios = Array.from({ length: 46 }, (_, j) => j).filter((j) => j !== 19).map((j) => `<polyline points="${linha(j)}" stroke="#96cdd9" stroke-width="1.2" opacity="${0.25 + 0.032 * ((j * 7) % 10)}"/>`).join('')
const b = await chromium.launch({ channel: process.env.CANAL ?? 'msedge' })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
await p.setContent(`<style>
@font-face{font-family:M;src:url(data:font/woff2;base64,${letra});font-weight:200 900;font-stretch:75% 125%}
body{margin:0;width:1200px;height:630px;overflow:hidden;background:#062c37;color:#fff;font-family:M;position:relative}
svg{position:absolute;inset:0;transform:translateY(64px)}
h1{position:absolute;left:52px;top:44px;margin:0;font-size:147px;line-height:1;letter-spacing:-.045em;font-weight:820;font-stretch:116%;white-space:nowrap}
p{position:absolute;left:60px;top:212px;margin:0;font-size:35px;font-weight:480}
</style><svg width="1200" height="630" fill="none" stroke-linejoin="round">${fios}<polyline points="${linha(19)}" stroke="#ffb84d" stroke-width="6"/></svg><h1>Willyam Victor</h1><p>Análise de dados e ferramentas internas para empresas</p>`)
await p.evaluate(() => document.fonts.ready)
await p.screenshot({ path: 'public/og.png' })
await b.close()
