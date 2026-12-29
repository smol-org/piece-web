import { useLayoutEffect, useRef } from 'react'
import { useTabList } from 'react-aria'
import { Item, useTabListState } from 'react-stately'
import type { Key } from 'react-aria'
import { cn } from '@/utils/cn'
import { useGlide } from '@/utils/use-glide'
import { tabs } from './tabs.styles'
import { TabsTab } from './tabs-tab'
import { TabsPanel } from './tabs-panel'
import { useTabsOverflow } from './use-tabs-overflow'
import type { TabsProps, TabItem } from './tabs.types'

export function Tabs(props: TabsProps) {
  const { items, size, variant, orientation, onClose, className, ...ariaProps } = props

  const state = useTabListState<TabItem>({
    ...ariaProps,
    items,
    disabledKeys: items.filter((item) => item.isDisabled).map((item) => item.key),
    children: (item) => (
      <Item key={item.key} aria-label={item.isIconOnly ? item['aria-label'] : undefined}>
        {item.title}
      </Item>
    ),
  })

  const tabListRef = useRef<HTMLDivElement>(null)
  const { tabListProps } = useTabList({ ...ariaProps, orientation }, state, tabListRef)

  // Before useTabListState's own effect, which falls back to the first tab
  const lastItems = useRef(items)
  const closingKey = useRef<Key | null>(null)
  useLayoutEffect(() => {
    const before = lastItems.current
    lastItems.current = items
    const isUsable = (key: Key) => items.some((item) => item.key === key && !item.isDisabled)
    const index = before.findIndex((item) => item.key === state.selectedKey)
    if (index !== -1 && !items.some((item) => item.key === state.selectedKey)) {
      const next = [...before.slice(index + 1), ...before.slice(0, index).reverse()].find((item) => isUsable(item.key))
      if (next) state.setSelectedKey(next.key)
      return
    }
    // The closed tab took the focus with it
    if (closingKey.current !== null && !items.some((item) => item.key === closingKey.current)) {
      closingKey.current = null
      if (document.activeElement === document.body) {
        tabListRef.current?.querySelector<HTMLElement>('[role="tab"][data-selected="true"]')?.focus()
      }
    }
  })

  const itemKeys = items.map((item) => item.key).join('\n')
  const highlight = useGlide(tabListRef, state.selectedKey, itemKeys)
  const overflow = useTabsOverflow(tabListRef, state.selectedKey, itemKeys)

  const styles = tabs({ size, variant, orientation })
  const selectedItem = items.find((item) => item.key === state.selectedKey)

  return (
    <div className={cn(styles.base(), className)}>
      <div {...tabListProps} ref={tabListRef} className={styles.tabList()} data-overflow={overflow}>
        {highlight ? <span {...highlight} className={styles.highlight()} aria-hidden="true" /> : null}
        {[...state.collection].map((node) => (
          <TabsTab
            key={node.key}
            node={node}
            state={state}
            styles={styles}
            onClose={
              onClose
                ? () => {
                    closingKey.current = node.key
                    onClose(node.key)
                  }
                : undefined
            }
          />
        ))}
      </div>
      {/* Keyed, since useTabPanel keeps the id it starts with and the tab points at the panel by id. */}
      <TabsPanel key={state.selectedKey} state={state} styles={styles}>
        {selectedItem?.content}
      </TabsPanel>
    </div>
  )
}
