import { useRef } from 'react'
import { useTabPanel } from 'react-aria'
import type { ReactNode } from 'react'
import type { TabListState } from 'react-stately'
import type { tabs } from './tabs.styles'
import type { TabItem } from './tabs.types'

interface TabsPanelProps {
  state: TabListState<TabItem>
  styles: ReturnType<typeof tabs>
  children: ReactNode
}

export function TabsPanel({ state, styles, children }: TabsPanelProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { tabPanelProps } = useTabPanel({}, state, ref)

  return (
    <div {...tabPanelProps} ref={ref} className={styles.panel()}>
      {children}
    </div>
  )
}
