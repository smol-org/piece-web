import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { mergeProps, useButton, useFocusRing, useHover } from 'react-aria'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { SearchIcon } from '@/icons'
import { exitDuration } from '@/styles/motion'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { parseAnsi } from './ansi'
import { ansiColorClass, consoleStyles } from './console.styles'
import type { ConsoleProps } from './console.types'
import { FindBar } from './find-bar'
import { splitMatches, useFind } from './find'

type ConsoleStyles = ReturnType<typeof consoleStyles>

// No variants, and a new object every render would defeat ConsoleLine's memo.
const styles = consoleStyles()

// Within this many pixels of the bottom still counts as "following" the log.
const stickThreshold = 24
const historyLimit = 100
// Room for the find bar above a match that's scrolled to.
const findBarSpace = 56

interface ConsoleLineProps {
  line: string
  // Where matches start in the text without its escape codes.
  matches?: number[]
  matchLength: number
  // The one of them that's stepped to.
  currentMatch: number | null
  isHighlighted: boolean
  styles: ConsoleStyles
}

const ConsoleLine = memo(function ConsoleLine({ line, matches, matchLength, currentMatch, isHighlighted, styles }: ConsoleLineProps) {
  const segments = parseAnsi(line)
  let offset = 0
  return (
    <div className={styles.line()} data-highlighted={isHighlighted}>
      {segments.length === 0
        ? ' '
        : segments.map((s, i) => {
            const start = offset
            offset += s.text.length
            return (
              <span
                key={i}
                className={cn(
                  s.color && ansiColorClass[s.color],
                  s.bold && 'font-semibold',
                  s.dim && 'opacity-60',
                  s.italic && 'italic',
                  s.underline && 'underline',
                )}
                // 24 bit colours come from the output itself, there's no token to map them to.
                style={s.rgb ? { color: s.rgb } : undefined}
              >
                {matches
                  ? splitMatches(s.text, start, matches, matchLength).map((part, p) =>
                      part.match === null ? (
                        part.text
                      ) : (
                        <mark key={p} className={styles.match()} data-current={part.match === currentMatch}>
                          {part.text}
                        </mark>
                      ),
                    )
                  : s.text}
              </span>
            )
          })}
    </div>
  )
})

function JumpButton({ onPress, styles }: { onPress: () => void; styles: ConsoleStyles }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ onPress }, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()
  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={styles.jump()}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      Jump to latest
    </button>
  )
}

export function Console(props: ConsoleProps) {
  const {
    lines,
    firstLineNumber = 0,
    highlightedLine,
    onCommand,
    isInputDisabled = false,
    inputPlaceholder = 'Type a command',
    commandPrefix,
    emptyContent,
    isSearchable = false,
    className,
  } = props

  const logRef = useRef<HTMLDivElement>(null)
  const stickRef = useRef(true)
  const [isFollowing, setIsFollowing] = useState(true)
  const [value, setValue] = useState('')
  const historyRef = useRef<string[]>([])
  const historyIndexRef = useRef<number | null>(null)
  const draftRef = useRef('')
  const { focusProps, isFocusVisible } = useFocusRing()

  const [isFinding, setIsFinding] = useState(false)
  const { isMounted: isFindMounted, isExiting: isFindExiting } = usePresence(isFinding, exitDuration.popover)
  const findInputRef = useRef<HTMLInputElement>(null)
  const { query, setQuery, current, setCurrent, matches, startsByLine, index } = useFind(lines, firstLineNumber, isFinding)
  const currentMatch = matches[index]
  // New lines would carry the current match away, so the log holds still until the bar closes or Jump is pressed
  const holdRef = useRef(false)

  const firstInView = () => {
    const el = logRef.current
    if (!el) return undefined
    // Rows behind the find bar would have to scroll, unless the log is at the top
    const viewTop = el.getBoundingClientRect().top + (el.scrollTop > 0 ? findBarSpace : 0)
    return matches.find(({ line }) => {
      const row = el.children[line - firstLineNumber]
      return row !== undefined && row.getBoundingClientRect().top >= viewTop
    })
  }

  // Goes on from the current match while typing, and starts at what's in view
  useEffect(() => {
    if (!isFinding) return
    const next = current
      ? matches.find(({ line, start }) => line > current.line || (line === current.line && start >= current.start))
      : firstInView()
    setCurrent(next ?? matches.at(-1) ?? null)
    // Not for new lines, and not for opening it again, which only highlights the last search
  }, [query])

  useEffect(() => {
    const el = logRef.current
    const mark = el?.querySelector('mark[data-current=true]')
    if (!el || !mark) return
    holdRef.current = true
    stickRef.current = false
    const view = el.getBoundingClientRect()
    const { top, bottom } = mark.getBoundingClientRect()
    if (top < view.top + findBarSpace || bottom > view.bottom) el.scrollTop += top - view.top - el.clientHeight / 2
  }, [current])

  const openFind = () => {
    if (isFinding) findInputRef.current?.select()
    setIsFinding(true)
  }

  const closeFind = () => {
    setIsFinding(false)
    setCurrent(null)
    holdRef.current = false
    onScroll()
    logRef.current?.focus({ preventScroll: true })
  }

  const stepMatch = (step: 1 | -1) => {
    // Nothing is current yet when it was opened again, or when the matches came in after the search
    const match = index === -1 ? (firstInView() ?? matches.at(-1)) : matches[(index + step + matches.length) % matches.length]
    if (match) setCurrent({ ...match })
  }

  const onFindShortcut = (event: KeyboardEvent) => {
    if (event.key.toLowerCase() !== 'f' || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return
    event.preventDefault()
    openFind()
  }

  useLayoutEffect(() => {
    const el = logRef.current
    if (el && stickRef.current) el.scrollTop = el.scrollHeight
    // Lines added below a held log don't scroll it
    else if (holdRef.current) onScroll()
  }, [lines])

  useEffect(() => {
    const el = logRef.current
    const row = highlightedLine === undefined ? undefined : el?.children[highlightedLine - firstLineNumber]
    if (!el || !row) return
    // Scrolling away from the bottom also stops the log from following
    el.scrollTop += row.getBoundingClientRect().top - el.getBoundingClientRect().top - el.clientHeight / 2
    // Only when it's another line, not for every new one
  }, [highlightedLine])

  // Getting smaller hides the last lines without a scroll event, e.g. when a notice opens above.
  useEffect(() => {
    const el = logRef.current
    if (!el) return
    const observer = new ResizeObserver(() => {
      if (stickRef.current) el.scrollTop = el.scrollHeight
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const onScroll = () => {
    const el = logRef.current
    if (!el) return
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < stickThreshold
    stickRef.current = atBottom && !holdRef.current
    if (atBottom !== isFollowing) setIsFollowing(atBottom)
  }

  const jumpToLatest = () => {
    const el = logRef.current
    if (!el) return
    holdRef.current = false
    stickRef.current = true
    setIsFollowing(true)
    el.scrollTop = el.scrollHeight
  }

  const submit = () => {
    const command = value.trim()
    if (!command || !onCommand) return
    onCommand(command)
    const history = historyRef.current
    if (history[history.length - 1] !== command) history.push(command)
    if (history.length > historyLimit) history.shift()
    historyIndexRef.current = null
    setValue('')
    jumpToLatest()
  }

  // Up and down walk through previously sent commands, like a shell.
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const history = historyRef.current
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    } else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      if (historyIndexRef.current === null) {
        draftRef.current = value
        historyIndexRef.current = history.length - 1
      } else {
        historyIndexRef.current = Math.max(historyIndexRef.current - 1, 0)
      }
      setValue(history[historyIndexRef.current] ?? '')
    } else if (e.key === 'ArrowDown' && historyIndexRef.current !== null) {
      e.preventDefault()
      const next = historyIndexRef.current + 1
      if (next >= history.length) {
        historyIndexRef.current = null
        setValue(draftRef.current)
      } else {
        historyIndexRef.current = next
        setValue(history[next] ?? '')
      }
    }
  }

  return (
    <div className={cn(styles.base(), className)} onKeyDown={isSearchable ? onFindShortcut : undefined}>
      <div
        {...focusProps}
        ref={logRef}
        onScroll={onScroll}
        className={styles.log()}
        role="log"
        aria-label={props['aria-label']}
        // Game servers can print hundreds of lines a second, announcing each
        // one would make a screen reader unusable.
        aria-live="off"
        // Scrollable regions need to be keyboard reachable.
        tabIndex={0}
        data-focus-visible={isFocusVisible}
      >
        {lines.length === 0 && emptyContent ? <div className={styles.empty()}>{emptyContent}</div> : null}
        {lines.map((line, i) => (
          <ConsoleLine
            key={firstLineNumber + i}
            line={line}
            matches={startsByLine.get(firstLineNumber + i)}
            matchLength={query.length}
            currentMatch={currentMatch?.line === firstLineNumber + i ? currentMatch.start : null}
            isHighlighted={highlightedLine === firstLineNumber + i}
            styles={styles}
          />
        ))}
      </div>
      {isSearchable && !isFinding ? (
        <Button isIconOnly size="sm" variant="light" aria-label="Find in the log" className={styles.findButton()} onPress={openFind}>
          <Icon icon={SearchIcon} />
        </Button>
      ) : null}
      {isFindMounted ? (
        <FindBar
          query={query}
          onQueryChange={setQuery}
          index={index}
          count={matches.length}
          onStep={stepMatch}
          onClose={closeFind}
          isExiting={isFindExiting}
          inputRef={findInputRef}
          styles={styles}
        />
      ) : null}
      {!isFollowing && lines.length > 0 ? <JumpButton onPress={jumpToLatest} styles={styles} /> : null}
      {onCommand ? (
        <div className={styles.inputRow()}>
          {commandPrefix ? <span className={styles.prefix()}>{commandPrefix}</span> : null}
          <input
            className={styles.input()}
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              historyIndexRef.current = null
            }}
            onKeyDown={onKeyDown}
            disabled={isInputDisabled}
            placeholder={inputPlaceholder}
            aria-label={`${props['aria-label']} command`}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
      ) : null}
    </div>
  )
}
