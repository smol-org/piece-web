import { Fragment } from 'react'
import { cn } from '@/utils/cn'
import { reveal, revealStyle } from './reveal.styles'
import type { RevealTextProps } from './reveal.types'

// Graphemes, so an accent or an emoji stays in one piece.
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })

export function RevealText({ text, isShown = true, index = 0, distance = 10, step = 18, className }: RevealTextProps) {
  const styles = reveal()
  let nextIndex = index

  return (
    <span className={cn(className)}>
      <span className={styles.hiddenText()}>{text}</span>
      {/* The key recreates the letters so new text replays instead of swapping in place. */}
      <span key={text} aria-hidden="true">
        {text.split(' ').map((word, wordIndex) => (
          <Fragment key={wordIndex}>
            {wordIndex > 0 ? ' ' : null}
            {/* Words stay whole, so long text wraps between them and not mid-word. */}
            <span className={styles.word()}>
              {Array.from(segmenter.segment(word), ({ segment }) => {
                const letterIndex = nextIndex++
                return (
                  <span
                    key={letterIndex}
                    className={styles.letter()}
                    data-shown={isShown}
                    style={revealStyle({ index: letterIndex, step, distance })}
                  >
                    {segment}
                  </span>
                )
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </span>
  )
}
