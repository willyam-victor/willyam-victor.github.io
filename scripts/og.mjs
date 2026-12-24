// Gera public/og.png, a imagem que o LinkedIn mostra ao partilhar o site. Uso: node scripts/og.mjs
import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'

const b64 = (f) => readFileSync(f).toString('base64')
const letra = b64('node_modules/@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2')
const captura = b64('public/capturas/vendas.webp')
const b = await chromium.launch({ channel: process.env.CANAL ?? 'msedge' })
const p = await b.newPage({ viewport: { width: 1200, height: 630 } })
await p.setContent(`<style>
@font-face{font-family:P;src:url(data:font/woff2;base64,${letra});font-weight:100 900}
body{margin:0;width:1200px;height:630px;overflow:hidden;background:#083a47;color:#fff;font-family:P;position:relative}
div{position:absolute;left:64px;top:150px;width:430px}
h1{margin:0;font-size:60px;line-height:1.08;letter-spacing:-.015em;font-weight:700}
p{margin:22px 0 0;font-size:29px;line-height:1.35;color:#b4d3db}
img{position:absolute;left:540px;top:70px;width:900px;border-radius:8px}
</style><div><h1>Willyam Victor</h1><p>Análise de dados e ferramentas internas para empresas</p></div><img src="data:image/webp;base64,${captura}">`)
await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]))
await p.screenshot({ path: 'public/og.png' })
await b.close()
