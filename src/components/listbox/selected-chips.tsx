import type { ReactNode } from 'react'
import type { Key } from 'react-stately'
import { Chip } from '@/components/chip'
import { listbox } from './listbox.styles'

export interface SelectedItem {
  key: Key
  rendered: ReactNode
  textValue: string
}

interface SelectedChipsProps {
  items: SelectedItem[]
  size?: 'sm' | 'md' | 'lg'
  // Left out when the selection can't change.
  onRemove?: (key: Key) => void
}

// The picked options of a Select or Combobox with selectionMode="multiple".
export function SelectedChips({ items, size, onRemove }: SelectedChipsProps) {
  return (
    <div className={listbox().chips()}>
      {items.map((item) => (
        <Chip
          key={item.key}
          size={size === 'lg' ? 'md' : 'sm'}
          className="max-w-full"
          onClose={onRemove ? () => onRemove(item.key) : undefined}
          // Out of the tab order, a keyboard unpicks options in the list
          closeButtonProps={{
            'aria-label': `Remove ${item.textValue}`,
            excludeFromTabOrder: true,
            preventFocusOnPress: true,
          }}
        >
          {item.rendered}
        </Chip>
      ))}
    </div>
  )
}
