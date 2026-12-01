import { T } from './theme.mjs'
import { TYPO } from './typography.mjs'
import { GEO } from './geometry.mjs'

const PAD = GEO.PAD
const CHROME_H = GEO.PANE.CHROME_H
const INSET = 24
const TITLE_Y = 81
const TOPICS_Y = 119

/**
 * A montagem de caracteres.
 *
 * A largura NÃO depende do avanço da fonte: cada linha é um <text> com
 * `textLength` fixo, então as 265 colunas fecham em 796px em qualquer sistema.
 * Sem isso, a diferença entre o avanço do Consolas (0.55) e o do DejaVu (0.602)
 * seria de 66px — a arte transbordaria o painel numa máquina e ficaria torta
 * na outra, e nada avisaria (§0.4).
 *
 * Célula de 3.0 x 5px: o quadro é quadrado na origem e 87 colunas por 52
 * linhas devolvem 261 x 260px, quadrado de novo.
 */
export const ASCII = Object.freeze({
  SRC: 'data/ascii-frames.json',
  FONT: 5,
  LINE_H: 5,
  GUTTER: 2,                    // colunas em branco entre um quadro e o próximo
  W: GEO.CANVAS.W - PAD * 2,    // 796 — fixada por textLength, não medida
  FILL: T.ink,
  /**
   * Ordem de EXIBIÇÃO, que não é a de geração: o quadro 03 vai ao centro e o
   * 02 à direita. Herdada do banner (§8), junto com as descrições — o texto
   * alternativo acompanha o que está desenhado, nunca o nome do arquivo.
   */
  ORDER: Object.freeze([
    Object.freeze({ id: 'frame-01',
      alt: 'agachado sobre um banco de concreto, segurando um asterisco luminoso nas mãos' }),
    Object.freeze({ id: 'frame-03',
      alt: 'agachado no banco entre dois símbolos luminosos apoiados nele' }),
    Object.freeze({ id: 'frame-02',
      alt: 'deitado de lado sobre o banco, com o mesmo asterisco luminoso' }),
  ]),
})

export const ABOUT_PANE = Object.freeze({
  W: GEO.CANVAS.W,
  RX: GEO.PANE.RX,
  CHROME_H,
  PAD,
  TITLE: 'agent://blog',
  HUE: T.accent,

  HEADING: 'Blog',
  TOPICS: 'Tecnologia · Código · Boas práticas · Opiniões',
  CTA: 'Leia o blog ↗',
  CTA_Y: GEO.DOT.CY + TYPO.BASELINE_NUDGE,
})

export const aboutLayout = (rows) => {
  const artTop = TOPICS_Y + INSET
  const artH = rows * ASCII.LINE_H
  return { artTop, artH, H: artTop + artH + PAD }
}

const FLASH_STEP = 0.85   // intervalo entre dois disparos
const FLASH_DECAY = 0.65  // do disparo até o fim do brilho
export const ABOUT_TIME = Object.freeze({
  FIRST_FLASH: 0.65,
  FLASH_STEP, FLASH_DECAY,
  FLASH_PEAK: 0.09,     // subida rápida, seguida de uma cauda mais suave
  ART_DUR: (ASCII.ORDER.length - 1) * FLASH_STEP + FLASH_DECAY,
  TRAIL_PAD: 0.15,

})

export const ABOUT_HREF = 'https://www.augustowestphal.com.br/blog'

/** Tipografia compartilhada com a abertura e recuo em torno das fotos de habilidades. */
export const SKILLS = Object.freeze({
  WIDTH: ABOUT_PANE.W, PHOTO: 112, PHOTO_PAD: 18, INSET, TITLE_Y, STACK_Y: TOPICS_Y, TITLE_SIZE: 35,
  SECTIONS: [
    { id: 'interfaces', title: 'Interfaces web', stack: 'React · Next.js · TypeScript' },
    { id: 'apis', title: 'APIs e dados', stack: 'NestJS · GraphQL · PostgreSQL' },
    { id: 'qualidade', title: 'Qualidade de software', stack: 'Testes automatizados · Revisão de código' },
  ],
})
