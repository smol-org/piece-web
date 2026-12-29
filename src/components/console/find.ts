import { useMemo, useState } from 'react'

export interface Match {
  // Counted from the first line ever printed, so it stays the same when old lines are dropped.
  line: number
  start: number
}

const escapeCodes = /\x1b\[[0-9;]*[A-Za-z]/g

function findIn(text: string, query: string): number[] {
  // A regex, since lowercasing both can change where things are
  const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')
  return [...text.matchAll(pattern)].map((match) => match.index)
}

export interface TextPart {
  text: string
  // Where the match it belongs to starts, null for the text around matches.
  match: number | null
}

// Cuts one styled piece of a line where matches begin and end. A match can run over several pieces.
export function splitMatches(text: string, offset: number, starts: number[], length: number): TextPart[] {
  const parts: TextPart[] = []
  let at = 0
  for (const start of starts) {
    const from = Math.max(start - offset, at)
    const to = Math.min(start + length - offset, text.length)
    if (to <= from) continue
    if (from > at) parts.push({ text: text.slice(at, from), match: null })
    parts.push({ text: text.slice(from, to), match: start })
    at = to
  }
  if (at < text.length) parts.push({ text: text.slice(at), match: null })
  return parts
}

export function useFind(lines: readonly string[], firstLineNumber: number, isOpen: boolean) {
  const [query, setQuery] = useState('')
  const [current, setCurrent] = useState<Match | null>(null)

  const matches = useMemo(() => {
    if (!isOpen || !query) return []
    return lines.flatMap((line, i) =>
      findIn(line.replace(escapeCodes, ''), query).map((start): Match => ({ line: firstLineNumber + i, start })),
    )
  }, [lines, firstLineNumber, isOpen, query])

  const startsByLine = useMemo(() => {
    const starts = new Map<number, number[]>()
    for (const { line, start } of matches) {
      const inLine = starts.get(line)
      if (inLine) inLine.push(start)
      else starts.set(line, [start])
    }
    return starts
  }, [matches])

  // The current match can be dropped with its line, the one after it takes over
  const index = current
    ? matches.findIndex((match) => match.line > current.line || (match.line === current.line && match.start >= current.start))
    : -1

  return { query, setQuery, current, setCurrent, matches, startsByLine, index: index === -1 && current ? matches.length - 1 : index }
}
