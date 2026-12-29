import { useState } from 'react'
import { Snippet } from '@/components/snippet'
import { boolProp, colors, defineDemo, enumProp, textProp, threeSizes } from '../lib/demo'

export const snippetDemo = defineDemo({
  component: 'Snippet',
  description: 'A command or value people copy, like an install line or a server address.',
  accessibility: "Says when the text is copied. A masked value isn't read until it's shown.",
  props: {
    variant: enumProp(['flat', 'outline'], 'flat'),
    color: enumProp(colors, 'default'),
    size: enumProp(threeSizes, 'md'),
    text: textProp('play.example.com:25565', { isChildren: true }),
    symbol: textProp(''),
    isMasked: boolProp(),
    hideCopyButton: boolProp(),
  },
  Preview: function SnippetPreview({ values }) {
    const [copies, setCopies] = useState(0)
    return (
      <div className="flex flex-col items-center gap-3">
        <Snippet
          symbol={values.symbol || undefined}
          variant={values.variant}
          color={values.color}
          size={values.size}
          isMasked={values.isMasked}
          hideCopyButton={values.hideCopyButton}
          onCopy={() => setCopies((count) => count + 1)}
        >
          {values.text}
        </Snippet>
        <span className="text-xs text-foreground/50">Copied {copies} times</span>
      </div>
    )
  },
})
