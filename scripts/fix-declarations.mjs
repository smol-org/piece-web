// Makes the .d.ts files tsc emits readable from an app. tsc keeps the `@/`
// alias, which the app doesn't have, so each one becomes a relative path. It
// also keeps `import './styles/globals.css'`, which is only there for Vite and
// fails the app's typecheck since no declaration exists for it.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'

const dist = new URL('../dist', import.meta.url).pathname

for (const entry of readdirSync(dist, { recursive: true })) {
  if (!entry.endsWith('.d.ts')) continue
  const file = join(dist, entry)
  const source = readFileSync(file, 'utf8')
  const fixed = source
    .replace(/^import ['"][^'"]+\.css['"];?\n/gm, '')
    .replace(/(['"])@\/([^'"]+)\1/g, (_, quote, target) => {
      const path = relative(dirname(file), join(dist, target))
      return quote + (path.startsWith('.') ? path : `./${path}`) + quote
    })
  if (fixed !== source) writeFileSync(file, fixed)
}
