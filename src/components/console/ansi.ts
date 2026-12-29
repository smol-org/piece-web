// Minimal SGR parser, enough for game server and build tool output. Handles
// the 16 basic colours, bold, dim, italic, underline and 24 bit colour.
// Anything else (cursor movement, 256 colour) is dropped.

export type AnsiColor = 'black' | 'red' | 'green' | 'yellow' | 'blue' | 'magenta' | 'cyan' | 'white'

export interface AnsiSegment {
  text: string
  color: AnsiColor | null
  rgb: string | null
  bold: boolean
  dim: boolean
  italic: boolean
  underline: boolean
}

const colors: AnsiColor[] = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']

// \x1b is the ESC byte every sequence starts with.
const escape = /\x1b\[([0-9;]*)([A-Za-z])/g

interface State {
  color: AnsiColor | null
  rgb: string | null
  bold: boolean
  dim: boolean
  italic: boolean
  underline: boolean
}

const reset = (): State => ({ color: null, rgb: null, bold: false, dim: false, italic: false, underline: false })

function apply(state: State, codes: number[]) {
  for (let i = 0; i < codes.length; i++) {
    const code = codes[i] ?? 0
    if (code === 0) Object.assign(state, reset())
    else if (code === 1) state.bold = true
    else if (code === 2) state.dim = true
    else if (code === 3) state.italic = true
    else if (code === 4) state.underline = true
    else if (code === 22) state.bold = state.dim = false
    else if (code === 23) state.italic = false
    else if (code === 24) state.underline = false
    else if (code >= 30 && code <= 37) [state.color, state.rgb] = [colors[code - 30] ?? null, null]
    else if (code >= 90 && code <= 97) [state.color, state.rgb] = [colors[code - 90] ?? null, null]
    else if (code === 39) [state.color, state.rgb] = [null, null]
    else if (code === 38 && codes[i + 1] === 2) {
      const [r, g, b] = [codes[i + 2] ?? 0, codes[i + 3] ?? 0, codes[i + 4] ?? 0]
      state.rgb = `rgb(${r} ${g} ${b})`
      state.color = null
      i += 4
    } else if (code === 38 && codes[i + 1] === 5) i += 2
    else if (code === 48 && codes[i + 1] === 2) i += 4
    else if (code === 48 && codes[i + 1] === 5) i += 2
  }
}

export function parseAnsi(line: string): AnsiSegment[] {
  const segments: AnsiSegment[] = []
  const state = reset()
  let last = 0
  const push = (text: string) => {
    if (text) segments.push({ text, ...state })
  }
  for (const match of line.matchAll(escape)) {
    push(line.slice(last, match.index))
    last = match.index + match[0].length
    if (match[2] === 'm') apply(state, (match[1] || '0').split(';').map(Number))
  }
  push(line.slice(last))
  return segments
}
