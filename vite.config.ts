import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { pieceIcons } from './scripts/piece-icons'

// Every dependency stays an import the app resolves itself. Bundling react-aria
// made one Button cost 240 KB and gave the app a second copy of react-aria.
const pkg = JSON.parse(readFileSync(resolve(__dirname, 'package.json'), 'utf8')) as {
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}
const externals = Object.keys({ ...pkg.dependencies, ...pkg.peerDependencies })
const isExternal = (id: string) => externals.some((name) => id === name || id.startsWith(`${name}/`))

export default defineConfig({
  plugins: [react(), tailwindcss(), pieceIcons(__dirname)],
  server: { open: false },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: isExternal,
      // One file per module, so the app's bundler drops the components it doesn't import.
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
    cssCodeSplit: false,
    sourcemap: true,
    emptyOutDir: false,
  },
})
