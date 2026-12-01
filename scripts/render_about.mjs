/**
 * Desenha o cartão do blog (assets/about-blog.svg): a sessão de fotos em
 * caracteres, e a legenda embaixo. É a seção de abertura do README.
 *
 * A arte vem pronta de `data/ascii-frames.json`, gerada por prep_ascii.py —
 * local e à mão (§1.1). Aqui não se decodifica imagem nenhuma: o CI é Node
 * puro e só desenha o que já está medido.
 *
 * Um flash revela cada retrato da esquerda para a direita. O título e os tópicos ficam sempre visíveis.
 *
 * Uso:
 *   node scripts/render_about.mjs
 *   STATIC=1 node scripts/render_about.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import {
  T, TYPO, KEYTIME_DECIMALS,
  ASCII, ABOUT_PANE as P, aboutLayout, ABOUT_TIME as ATIME,
} from './lib/constants/index.mjs'
import { assertAsciiGrid, assertBudget } from './lib/assert.mjs'
import { tag, text, animate } from './lib/svg.mjs'
import { paneFrame, paneChrome } from './lib/pane.mjs'

import { SKILLS } from './lib/constants/about.mjs'
const STATIC = process.env.STATIC === '1'

const svgOpen = (w, h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" ` +
  `viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">\n` +
  // Só a família: o tamanho vem por atributo (ver text() em lib/svg.mjs).
    `<style>text{font-family:${TYPO.STACK}}@media(prefers-reduced-motion:reduce){.flash{display:none}}</style>`

/** Une os três quadros numa linha só por fileira, com a calha entre eles. */
function montagem(dados) {
  const sep = ' '.repeat(ASCII.GUTTER)
  const quadros = ASCII.ORDER.map(({ id }) => {
    const arte = dados.frames[id]
    if (!arte) throw new Error(`${ASCII.SRC}: quadro "${id}" não existe`)
    return assertAsciiGrid(arte, dados.cols, `arte/${id}`)
  })
  return Array.from({ length: dados.rows },
    (_, y) => quadros.map((q) => q[y]).join(sep))
}

/** A arte está pronta sob três véus; cada disparo revela um quadro. */
function flashes(areas, total, primeiro = 0) {
  if (STATIC) return ''
  const brilho = tag('radialGradient', { id: 'luz', cx: '44%', cy: '38%', r: '78%' },
    tag('stop', { offset: '0%', 'stop-color': T.ink }) +
    tag('stop', { offset: '100%', 'stop-color': T.ink, 'stop-opacity': '0.12' }))
  const quadros = areas.map((area, i) => {
    const inicio = ATIME.FIRST_FLASH + (primeiro + i) * ATIME.FLASH_STEP
    const tempo = (offset) => ((inicio + offset) / total).toFixed(KEYTIME_DECIMALS)
    const keyTimes = `0;${tempo(0)};${tempo(ATIME.FLASH_PEAK)};${tempo(ATIME.FLASH_DECAY)};1`
    const camada = (fill, values, nome) => tag('rect', { ...area, fill, opacity: 0 },
      animate({ attr: 'opacity', values, keyTimes, dur: total, repeat: false, where: `sobre/${i}/${nome}` }))
    return camada(T.bg, '0.94;0.94;0;0;0', 'exposição') +
      camada('url(#luz)', '0;0;0.68;0;0', 'luz')
  })
  return tag('defs', {}, brilho) + tag('g', { class: 'flash' }, quadros.join('\n'))
}

function cabecalho(titulo, topicos) {
  return text(SKILLS.INSET, SKILLS.TITLE_Y, T.ink, titulo,
    { 'font-size': SKILLS.TITLE_SIZE, 'font-weight': TYPO.SECTION_WEIGHT }) +
    text(SKILLS.INSET, SKILLS.STACK_Y, T.accent, topicos, { 'font-size': TYPO.SIZE.section })
}

const total = ATIME.FIRST_FLASH + ATIME.ART_DUR + ATIME.TRAIL_PAD

function cartao(dados) {
  const linhasArte = montagem(dados)
  const L = aboutLayout(linhasArte.length)

  const arte = linhasArte.map((linha, y) => text(
    P.PAD, L.artTop + (y + 1) * ASCII.LINE_H, ASCII.FILL, linha,
    { 'font-size': ASCII.FONT, textLength: ASCII.W, lengthAdjust: 'spacingAndGlyphs' },
  )).join('\n')

  const celula = ASCII.W / linhasArte[0].length
  const areas = ASCII.ORDER.map((_, i) => ({
    x: P.PAD + i * (dados.cols + ASCII.GUTTER) * celula, y: L.artTop,
    width: dados.cols * celula, height: L.artH,
  }))

  const alt = `${P.TITLE} — três retratos de Augusto Caetano Westphal em montagem ` +
    `de caracteres, da mesma sessão: ${ASCII.ORDER.map((f) => f.alt).join('; ')}. ` +
    `${P.TOPICS}. Leia o blog.`

  return [
    svgOpen(P.W, L.H, alt),
    tag('rect', { x: 0, y: 0, width: P.W, height: L.H, fill: T.bg }),
    paneFrame(P.W, L.H),
    paneChrome(P.W, P.TITLE, P.HUE),
    // À direita da barra de título; ancorado no fim, não numa largura estimada.
    text(P.W - P.PAD, P.CTA_Y, T.ink, P.CTA, { 'text-anchor': 'end' }),
    cabecalho(P.HEADING, P.TOPICS),
    arte,
    flashes(areas, total),
    '</svg>',
  ].join('\n')
}

function faixa(dados, secao, i) {
  const { WIDTH, PHOTO, PHOTO_PAD } = SKILLS
  const h = P.CHROME_H + PHOTO + PHOTO_PAD * 2
  const area = { x: WIDTH - PHOTO - PHOTO_PAD, y: P.CHROME_H + PHOTO_PAD, width: PHOTO, height: PHOTO }
  const id = `skill-${secao.id}`
  const linhas = assertAsciiGrid(dados.frames[id], dados.cols, id)
  const alturaLinha = PHOTO / linhas.length
  const retrato = linhas.map((linha, y) => text(area.x, area.y + (y + 1) * alturaLinha,
    ASCII.FILL, linha, { 'font-size': alturaLinha, textLength: PHOTO, lengthAdjust: 'spacingAndGlyphs' }))
  return [
    svgOpen(WIDTH, h, secao.title), paneFrame(WIDTH, h), paneChrome(WIDTH, 'perfil://habilidades', P.HUE),
    cabecalho(secao.title, secao.stack),
    ...retrato, flashes([area], total, i), '</svg>',
  ].join('\n')
}

function salvar(nome, svg) {
  assertBudget(svg)
  writeFileSync(`assets/${nome}.svg`, svg + '\n', 'utf8')
}

const main = () => {
  const dados = JSON.parse(readFileSync(ASCII.SRC, 'utf8'))
  mkdirSync('assets', { recursive: true })
  salvar('about-blog', cartao(dados))
  SKILLS.SECTIONS.forEach((secao, i) => salvar(`skill-${secao.id}`, faixa(dados, secao, i)))
}

try { main() } catch (e) { console.error('!', e.message); process.exit(1) }
