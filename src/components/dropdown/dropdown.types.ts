import type { ReactElement, ReactNode } from 'react'
import type { MenuTriggerProps } from 'react-stately'

export interface DropdownProps extends MenuTriggerProps {
  children: ReactNode
  isDisabled?: boolean
}

export interface DropdownTriggerProps {
  children: ReactElement<Record<string, unknown>>
}
