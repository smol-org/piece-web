import type { ReactNode } from 'react'

// Just enough JSX highlighting for the generated snippets: tags, attribute names and strings.
const pattern = /(<\/?)([A-Z][\w.]*)|("[^"\n]*"|'[^'\n]*')|([a-zA-Z-]+)(?==)|(\/?>)|^(\s+)([a-zA-Z]+)$/gm

export function highlight(code: string): ReactNode[] {
  const parts: ReactNode[] = []
  let last = 0
  for (const match of code.matchAll(pattern)) {
    const index = match.index
    if (index > last) parts.push(code.slice(last, index))
    const [whole, bracket, tag, string, attribute, close, indent, bareAttribute] = match
    if (tag !== undefined) {
      parts.push(
        <span key={index} className="text-foreground/40">
          {bracket}
        </span>,
        <span key={`${index}t`} className="text-primary">
          {tag}
        </span>,
      )
    } else if (string !== undefined) {
      parts.push(
        <span key={index} className="text-success">
          {string}
        </span>,
      )
    } else if (attribute !== undefined) {
      parts.push(
        <span key={index} className="text-secondary">
          {attribute}
        </span>,
      )
    } else if (close !== undefined) {
      parts.push(
        <span key={index} className="text-foreground/40">
          {close}
        </span>,
      )
    } else if (bareAttribute !== undefined) {
      parts.push(
        indent,
        <span key={index} className="text-secondary">
          {bareAttribute}
        </span>,
      )
    } else {
      parts.push(whole)
    }
    last = index + whole.length
  }
  if (last < code.length) parts.push(code.slice(last))
  return parts
}
