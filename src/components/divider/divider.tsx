import { useSeparator } from 'react-aria'
import { cn } from '@/utils/cn'
import { divider } from './divider.styles'
import type { DividerProps } from './divider.types'

export function Divider({ orientation = 'horizontal', className }: DividerProps) {
  const { separatorProps } = useSeparator({ orientation })

  return <div {...separatorProps} className={cn(divider({ orientation }), className)} />
}
