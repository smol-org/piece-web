import { useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useAutocomplete, useListBox, useListBoxSection, useOption, useTextField } from 'react-aria'
import type { Key } from 'react-aria'
import { Item, Section, useListState, useOverlayTriggerState } from 'react-stately'
import type { ListState, Node } from 'react-stately'
import { exitDuration } from '@/styles/motion'
import { cn } from '@/utils/cn'
import { usePresence } from '@/utils/use-presence'
import { DialogShell } from '@/components/dialog'
import { Icon, IconSlot } from '@/components/icon'
import { Kbd } from '@/components/kbd'
import { SearchIcon } from '@/icons'
import { commandPalette } from './command-palette.styles'
import type { CommandPaletteStyles } from './command-palette.styles'
import type { Command, CommandPaletteProps } from './command-palette.types'

// Start and end positions in the title's characters (code points, not UTF-16 units).
type Range = [number, number]

// The query's letters in order, not necessarily together: "nwf" finds "New file". Letters that
// run on or start a word score higher. Same scoring as piece-native's palette.
function subsequence(text: string, query: string): { score: number; ranges: Range[] } | null {
  const chars = [...text]
  const wanted = [...query.replace(/\s/g, '').toLowerCase()]
  const ranges: Range[] = []
  let score = 0
  let index = 0
  for (const letter of wanted) {
    for (;;) {
      const char = chars[index]
      if (char === undefined) return null
      const before = chars[index - 1]
      index++
      if (char.toLowerCase() !== letter) continue
      const last = ranges[ranges.length - 1]
      if (last && last[1] === index - 1) {
        score += 3
        last[1] = index
      } else {
        score += before === undefined || !/[\p{L}\p{N}]/u.test(before) ? 2 : 1
        ranges.push([index - 1, index])
      }
      break
    }
  }
  // Shorter titles win a tie, so "Tabs" comes before "Table settings" for "tab".
  return { score: score - chars.length * 0.01, ranges }
}

// A keyword match alone ranks under every title match and highlights nothing.
function score(command: Command, query: string) {
  const found = subsequence(command.title, query)
  if (found) return found
  if (!command.keywords) return null
  const keyword = subsequence(command.keywords, query)
  return keyword ? { score: keyword.score - 1000, ranges: [] } : null
}

interface Entry {
  command: Command
  section?: string
  highlights: Range[]
  // Rows under Recent or in search results come from mixed groups, so they name theirs.
  showGroup: boolean
}

// With an empty search: recent commands, then the rest in their groups. Otherwise every match,
// best first, with no headings.
function listEntries(commands: Command[], recent: string[], query: string): Entry[] {
  if (query === '') {
    const recentCommands = recent.flatMap((key) => commands.filter((command) => command.key === key))
    const rest = commands.filter((command) => !recentCommands.includes(command))
    return [
      ...recentCommands.map((command) => ({ command, section: 'Recent', highlights: [], showGroup: true })),
      ...rest.map((command) => ({ command, section: command.group, highlights: [], showGroup: false })),
    ]
  }
  return commands
    .flatMap((command) => {
      const found = score(command, query)
      return found ? [{ score: found.score, entry: { command, highlights: found.ranges, showGroup: true } }] : []
    })
    .sort((a, b) => b.score - a.score)
    .map(({ entry }) => entry)
}

export function CommandPalette(props: CommandPaletteProps) {
  const { isOpen, onOpenChange, className, 'aria-label': ariaLabel = 'Command palette', ...contentProps } = props
  const state = useOverlayTriggerState({ isOpen, onOpenChange })
  const { isMounted, isExiting } = usePresence(state.isOpen, exitDuration.popover)

  if (!isMounted) {
    return null
  }

  const styles = commandPalette()

  return (
    <DialogShell
      state={state}
      isExiting={isExiting}
      hideCloseButton
      aria-label={ariaLabel}
      backdropClassName={styles.backdrop()}
      className={cn(styles.base(), className)}
    >
      <PaletteContent {...contentProps} styles={styles} onClose={state.close} />
    </DialogShell>
  )
}

interface PaletteContentProps extends Pick<CommandPaletteProps, 'commands' | 'recent' | 'placeholder' | 'emptyContent'> {
  styles: CommandPaletteStyles
  onClose: () => void
}

// Mounted only while the palette is open, so every opening starts from an empty search.
function PaletteContent(props: PaletteContentProps) {
  const { commands, recent = [], placeholder = 'Type a command', emptyContent = 'No matching commands', styles, onClose } = props
  const [inputValue, setInputValue] = useState('')
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const { inputProps, collectionProps, collectionRef } = useAutocomplete(
    { inputRef, collectionRef: listRef },
    { inputValue, setInputValue, focusedNodeId, setFocusedNodeId },
  )
  const { inputProps: fieldProps } = useTextField({ ...inputProps, 'aria-label': placeholder, placeholder }, inputRef)

  const query = inputValue.trim()
  const entries = useMemo(() => listEntries(commands, recent, query), [commands, recent, query])
  const byKey = new Map(entries.map((entry) => [entry.command.key, entry]))
  const hasIcons = entries.some((entry) => entry.command.icon)

  // Consecutive entries under the same heading become one section.
  const groups: { key: string; title?: string; entries: Entry[] }[] = []
  for (const entry of entries) {
    const last = groups[groups.length - 1]
    if (last && last.title === entry.section) last.entries.push(entry)
    else groups.push({ key: `${entry.section ?? ''}-${groups.length}`, title: entry.section, entries: [entry] })
  }
  const item = (entry: Entry) => (
    <Item key={entry.command.key} textValue={entry.command.title}>
      {entry.command.title}
    </Item>
  )
  const state = useListState<object>({
    children: groups.flatMap((group) =>
      group.title !== undefined
        ? [
            <Section key={group.key} title={group.title}>
              {group.entries.map(item)}
            </Section>,
          ]
        : group.entries.map(item),
    ),
  })

  const run = (key: Key) => {
    const entry = byKey.get(String(key))
    if (!entry) return
    onClose()
    entry.command.onAction()
  }

  const { listBoxProps } = useListBox(
    { ...collectionProps, 'aria-label': 'Commands', onAction: run, shouldFocusOnHover: true, autoFocus: 'first' },
    state,
    collectionRef,
  )

  const optionProps = { state, styles, byKey, hasIcons }

  return (
    <>
      <div className={styles.field()}>
        <Icon icon={SearchIcon} size={18} className={styles.fieldIcon()} />
        <input {...fieldProps} ref={inputRef} className={styles.input()} />
        <Kbd keys="escape" />
      </div>
      <div
        {...listBoxProps}
        ref={(node) => {
          collectionRef.current = node
        }}
        className={styles.list()}
      >
        {[...state.collection].map((node) =>
          node.type === 'section' ? (
            <PaletteSection key={node.key} section={node} {...optionProps} />
          ) : (
            <PaletteOption key={node.key} item={node} {...optionProps} />
          ),
        )}
        {entries.length === 0 ? <div className={styles.empty()}>{emptyContent}</div> : null}
      </div>
      <div className={styles.footer()}>
        <span>{entries.length === 1 ? '1 result' : `${entries.length} results`}</span>
        <span className="flex-1" />
        <Hint keys="up-down" label="Move" styles={styles} />
        <Hint keys="enter" label="Open" styles={styles} />
        <Hint keys="escape" label="Close" styles={styles} />
      </div>
    </>
  )
}

interface PartProps {
  state: ListState<object>
  styles: CommandPaletteStyles
  byKey: Map<string, Entry>
  hasIcons: boolean
}

function PaletteSection({ section, ...partProps }: PartProps & { section: Node<object> }) {
  const { itemProps, headingProps, groupProps } = useListBoxSection({ heading: section.rendered, 'aria-label': section['aria-label'] })
  const { state, styles } = partProps

  return (
    <div {...itemProps}>
      <span {...headingProps} className={styles.sectionHeading()}>
        {section.rendered}
      </span>
      <div {...groupProps} className={styles.group()}>
        {[...(state.collection.getChildren?.(section.key) ?? section.childNodes)].map((item) => (
          <PaletteOption key={item.key} item={item} {...partProps} />
        ))}
      </div>
    </div>
  )
}

function PaletteOption({ item, state, styles, byKey, hasIcons }: PartProps & { item: Node<object> }) {
  const ref = useRef<HTMLDivElement>(null)
  const { optionProps, isFocused } = useOption({ key: item.key }, state, ref)
  const entry = byKey.get(String(item.key))
  if (!entry) return null
  const { command } = entry

  return (
    <div {...optionProps} ref={ref} className={styles.option()} data-focused={isFocused}>
      {hasIcons ? (
        // Icon-less rows keep the tile's space so every title starts at the same x.
        <span className={cn(styles.optionIcon(), command.icon && styles.optionIconTile())}>
          <IconSlot icon={command.icon} size={14} />
        </span>
      ) : null}
      <span className={styles.optionLabel()}>{highlight(command.title, entry.highlights, styles.match())}</span>
      {entry.showGroup && command.group ? <span className={styles.optionGroup()}>{command.group}</span> : null}
      {command.shortcut ? <Kbd keys={command.shortcut} /> : null}
    </div>
  )
}

function highlight(title: string, ranges: Range[], className: string) {
  if (ranges.length === 0) return title
  const chars = [...title]
  const parts: ReactNode[] = []
  let at = 0
  for (const [start, end] of ranges) {
    if (start > at) parts.push(chars.slice(at, start).join(''))
    parts.push(
      <mark key={start} className={cn('bg-transparent', className)}>
        {chars.slice(start, end).join('')}
      </mark>,
    )
    at = end
  }
  if (at < chars.length) parts.push(chars.slice(at).join(''))
  return parts
}

function Hint({ keys, label, styles }: { keys: string; label: string; styles: CommandPaletteStyles }) {
  return (
    <span className={styles.hint()}>
      <Kbd keys={keys} />
      {label}
    </span>
  )
}
