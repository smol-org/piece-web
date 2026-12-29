import { Fragment, useMemo, useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useLocale, useTree, useTreeItem } from 'react-aria'
import { useTreeState } from 'react-stately'
import { useControlledState } from 'react-stately/useControlledState'
import type { KeyboardEvent, ReactNode } from 'react'
import type { Key, Node, Selection, TreeState } from 'react-stately'
import { Icon, IconSlot } from '@/components/icon'
import { Spinner } from '@/components/spinner'
import { ChevronRightIcon } from '@/icons'
import { cn } from '@/utils/cn'
import { TreeCollection } from './tree-collection'
import { tree } from './tree.styles'
import type { TreeItem, TreeProps } from './tree.types'

type TreeStyles = ReturnType<typeof tree>

const indent = (level: number) => ({ paddingLeft: `${4 + level * 16}px` })

function disabledKeysOf(items: TreeItem[]): Key[] {
  return items.flatMap((item) => [...(item.isDisabled ? [item.key] : []), ...disabledKeysOf(item.children ?? [])])
}

export function Tree(props: TreeProps) {
  const { items, defaultSelectedKey = null, onSelectionChange, defaultExpandedKeys, onExpandedChange, emptyContent = 'Empty', className } = props

  const [expandedKeys, setExpandedKeys] = useControlledState<Set<Key>>(
    props.expandedKeys ? new Set(props.expandedKeys) : undefined,
    new Set(defaultExpandedKeys),
    onExpandedChange,
  )
  // Without the callback here, it only fires when the key changes
  const [selectedKey, setSelectedKey] = useControlledState<Key | null>(props.selectedKey, defaultSelectedKey)

  const expandedList = JSON.stringify([...expandedKeys])
  // A controlled expandedKeys is a new set every render
  const collection = useMemo(() => new TreeCollection(items, expandedKeys), [items, expandedList])
  const disabledKeys = useMemo(() => disabledKeysOf(items), [items])

  function handleSelectionChange(keys: Selection) {
    if (keys === 'all') return
    const [key] = keys
    if (key === undefined) return
    if (collection.getItem(key)?.hasChildNodes) state.toggleKey(key)
    setSelectedKey(key)
    onSelectionChange?.(key)
  }

  const stateOptions = {
    collection,
    disabledKeys,
    expandedKeys,
    onExpandedChange: setExpandedKeys,
    selectionMode: 'single' as const,
    disallowEmptySelection: true,
    // Focus would go to a selected item inside a closed one and get lost
    selectedKeys: selectedKey !== null && collection.getItem(selectedKey) ? [selectedKey] : [],
    onSelectionChange: handleSelectionChange,
    // Pressing the selected folder still has to open and close it. Passed on by useTreeState, but missing in its type.
    allowDuplicateSelectionEvents: true,
  }
  const state: TreeState<TreeItem> = useTreeState<TreeItem>(stateOptions)

  const ref = useRef<HTMLDivElement>(null)
  const { gridProps } = useTree({ 'aria-label': props['aria-label'] }, state, ref)
  const styles = tree()

  // What follows an open item: its children, or a line about why there are none
  function renderItems(nodes: Iterable<Node<TreeItem>>): ReactNode {
    return [...nodes].map((node) => (
      <Fragment key={node.key}>
        <TreeRow node={node} state={state} styles={styles} />
        {node.value && node.hasChildNodes && expandedKeys.has(node.key) ? (
          <>
            {node.value.children?.length ? null : <TreeStatus item={node.value} level={node.level + 1} emptyContent={emptyContent} styles={styles} />}
            {renderItems(collection.getChildren(node.key))}
          </>
        ) : null}
      </Fragment>
    ))
  }

  return (
    <div {...gridProps} ref={ref} className={cn(styles.base(), className)}>
      {renderItems([...collection].filter((node) => node.level === 0))}
    </div>
  )
}

interface TreeRowProps {
  node: Node<TreeItem>
  state: TreeState<TreeItem>
  styles: TreeStyles
}

function TreeRow({ node, state, styles }: TreeRowProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { direction } = useLocale()
  const { rowProps, gridCellProps, isSelected, isDisabled } = useTreeItem({ node, hasChildItems: node.hasChildNodes }, state, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()
  const isExpanded = node.hasChildNodes && state.expandedKeys.has(node.key)

  // useTreeItem opens an item with this key, but doesn't go on to its first child
  function handleKeyDownCapture(event: KeyboardEvent) {
    if (event.key !== (direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight') || !isExpanded || node.firstChildKey == null) return
    state.selectionManager.setFocusedKey(node.firstChildKey)
  }

  return (
    <div
      {...mergeProps(rowProps, hoverProps, focusProps, { onKeyDownCapture: handleKeyDownCapture })}
      ref={ref}
      className={styles.row()}
      data-hover={isHovered}
      data-selected={isSelected}
      data-disabled={isDisabled}
      data-focus-visible={isFocusVisible}
    >
      <div {...gridCellProps} className={styles.cell()} style={indent(node.level)}>
        <span className={styles.chevronSpace()} aria-hidden="true">
          {node.hasChildNodes ? <Icon icon={ChevronRightIcon} size={14} className={styles.chevron()} data-expanded={isExpanded} /> : null}
        </span>
        {node.value?.icon ? (
          <span className={styles.icon()} aria-hidden="true">
            <IconSlot icon={node.value.icon} size={15} />
          </span>
        ) : null}
        <span className={styles.title()}>{node.rendered}</span>
      </div>
    </div>
  )
}

interface TreeStatusProps {
  item: TreeItem
  level: number
  emptyContent: ReactNode
  styles: TreeStyles
}

function TreeStatus({ item, level, emptyContent, styles }: TreeStatusProps) {
  let content: ReactNode = item.children ? emptyContent : null
  if (item.isLoading) {
    content = (
      <>
        <Spinner size="sm" />
        Loading
      </>
    )
  } else if (item.error) {
    content = item.error
  }
  if (!content) return null

  return (
    <div role="row" aria-level={level + 1}>
      <div role="gridcell" className={cn(styles.cell(), styles.status())} style={indent(level)} data-error={Boolean(item.error) && !item.isLoading}>
        <span className={styles.chevronSpace()} aria-hidden="true" />
        {content}
      </div>
    </div>
  )
}
