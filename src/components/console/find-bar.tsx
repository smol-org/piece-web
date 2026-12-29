import { useLayoutEffect } from 'react'
import type { KeyboardEvent, RefObject } from 'react'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { ChevronDownIcon, ChevronUpIcon, CloseIcon } from '@/icons'
import type { consoleStyles } from './console.styles'

interface FindBarProps {
  query: string
  onQueryChange: (query: string) => void
  // The current match's place in the list, -1 when there is none.
  index: number
  count: number
  onStep: (step: 1 | -1) => void
  onClose: () => void
  isExiting: boolean
  inputRef: RefObject<HTMLInputElement | null>
  styles: ReturnType<typeof consoleStyles>
}

function describeCount(index: number, count: number) {
  if (count === 0) return 'No matches'
  return index === -1 ? `${count} found` : `${index + 1} of ${count}`
}

export function FindBar({ query, onQueryChange, index, count, onStep, onClose, isExiting, inputRef, styles }: FindBarProps) {
  useLayoutEffect(() => {
    if (!isExiting) inputRef.current?.select()
  }, [isExiting, inputRef])

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      // A dialog around the console would close too
      event.stopPropagation()
      onClose()
    } else if (event.key === 'Enter' && event.target === inputRef.current && !event.nativeEvent.isComposing) {
      event.preventDefault()
      onStep(event.shiftKey ? -1 : 1)
    }
  }

  return (
    <div
      role="search"
      className={styles.findBar()}
      onKeyDown={handleKeyDown}
      data-placement="bottom"
      data-exiting={isExiting}
      inert={isExiting}
    >
      <input
        ref={inputRef}
        className={styles.findInput()}
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Find"
        aria-label="Find in the log"
        autoComplete="off"
        spellCheck={false}
      />
      <span role="status" className={styles.findCount()}>
        {query ? describeCount(index, count) : null}
      </span>
      <Button isIconOnly size="sm" variant="light" aria-label="Previous match" isDisabled={count === 0} className={styles.findAction()} onPress={() => onStep(-1)}>
        <Icon icon={ChevronUpIcon} />
      </Button>
      <Button isIconOnly size="sm" variant="light" aria-label="Next match" isDisabled={count === 0} className={styles.findAction()} onPress={() => onStep(1)}>
        <Icon icon={ChevronDownIcon} />
      </Button>
      <Button isIconOnly size="sm" variant="light" aria-label="Close find" className={styles.findAction()} onPress={onClose}>
        <Icon icon={CloseIcon} />
      </Button>
    </div>
  )
}
