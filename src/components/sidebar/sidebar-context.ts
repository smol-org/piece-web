import { createContext, useContext } from 'react'

interface SidebarContextValue {
  isCollapsed: boolean
  // Closes the popover a collapsed group shows its items in.
  onItemPress?: () => void
}

export const SidebarContext = createContext<SidebarContextValue>({ isCollapsed: false })

export function useSidebarContext() {
  return useContext(SidebarContext)
}
