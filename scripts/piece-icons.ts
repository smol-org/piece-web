import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'

const prefix = 'piece-icons:'
const variants = ['stroke', 'solid', 'duotone'] as const
// Size and color come from the Icon component, everything else on the root moves to a <g>.
const dropped = new Set(['xmlns', 'width', 'height', 'viewBox', 'color'])

// Turns `import x from 'piece-icons:close'` into the icon's markup for every variant.
// HugeIcons Pro may not be redistributed, so it's read from a piece-icons checkout next to
// this repo when there is one, and dist/ is never committed. Without it, or with
// PIECE_ICONS=free, every variant uses the free set in src/icons that `./icons web` writes.
export function pieceIcons(root: string): Plugin {
  const pro = resolve(root, '../piece-icons')
  const usePro = process.env.PIECE_ICONS !== 'free' && existsSync(pro)
  const local = resolve(root, 'src/icons')

  // The same order as piece-native: the asked-for Pro style, then Pro stroke, then brands.
  const folders = (variant: string) => [
    ...(usePro ? [variant, 'stroke', 'brands'].map((folder) => resolve(pro, folder)) : []),
    resolve(local, 'free'),
    resolve(local, 'brands'),
  ]

  return {
    name: 'piece-icons',
    resolveId(id) {
      return id.startsWith(prefix) ? `\0${id}` : undefined
    },
    load(id) {
      if (!id.startsWith(`\0${prefix}`)) return undefined
      const name = id.slice(prefix.length + 1)
      const markup = new Map<string, string>()
      const picked = variants.map((variant) => {
        const file = folders(variant)
          .map((folder) => resolve(folder, `${name}.svg`))
          .find((path) => existsSync(path))
        if (!file) throw new Error(`No SVG for icon "${name}". Run ./icons web in piece-icons.`)
        this.addWatchFile(file)
        const data = JSON.stringify(parse(readFileSync(file, 'utf8'), file))
        if (!markup.has(data)) markup.set(data, `svg${markup.size}`)
        return markup.get(data)
      })
      const constants = [...markup].map(([data, constant]) => `const ${constant} = ${data}`)
      const fields = variants.map((variant, index) => `${variant}: ${picked[index]}`)
      return `${constants.join('\n')}\nexport default { ${fields.join(', ')} }\n`
    },
  }
}

function parse(svg: string, file: string) {
  const match = svg.match(/^\s*<svg\b([^>]*)>([\s\S]*)<\/svg>\s*$/)
  if (!match) throw new Error(`Not an SVG: ${file}`)
  const [, rootAttributes = '', inner = ''] = match
  let viewBox = '0 0 24 24'
  const kept: string[] = []
  for (const [, name = '', value = ''] of rootAttributes.matchAll(/([\w:-]+)="([^"]*)"/g)) {
    if (name === 'viewBox') viewBox = value
    if (!dropped.has(name)) kept.push(`${name}="${value}"`)
  }
  const body = inner.trim().replace(/>\s+</g, '><')
  return { viewBox, body: kept.length ? `<g ${kept.join(' ')}>${body}</g>` : body }
}
