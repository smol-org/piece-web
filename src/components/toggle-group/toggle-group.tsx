import { useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useToggleButtonGroup, useToggleButtonGroupItem } from 'react-aria'
import { useToggleGroupState } from 'react-stately'
import type { ToggleGroupState } from 'react-stately'
import { cn } from '@/utils/cn'
import { usePressPop } from '@/utils/use-press-pop'
import { IconSlot } from '@/components/icon'
import { Tooltip } from '@/components/tooltip'
import { toggleGroup } from './toggle-group.styles'
import type { ToggleGroupItem, ToggleGroupProps } from './toggle-group.types'

export function ToggleGroup<T extends string>(props: ToggleGroupProps<T>) {
  const { items, selectionMode = 'multiple', selectedKeys, defaultSelectedKeys, onSelectionChange, size = 'md', isDisabled, className } = props

  const groupProps = {
    'aria-label': props['aria-label'],
    'aria-labelledby': props['aria-labelledby'],
    selectionMode,
    selectedKeys,
    defaultSelectedKeys,
    isDisabled,
    onSelectionChange: (keys: Set<string | number>) =>
      onSelectionChange?.(new Set(items.filter(({ key }) => keys.has(key)).map(({ key }) => key))),
  }
  const state = useToggleGroupState(groupProps)
  const ref = useRef<HTMLDivElement>(null)
  const { groupProps: ariaGroupProps } = useToggleButtonGroup(groupProps, state, ref)

  return (
    <div {...ariaGroupProps} ref={ref} className={cn(toggleGroup().base(), className)}>
      {items.map((item) => (
        <Toggle key={item.key} item={item} state={state} size={size} />
      ))}
    </div>
  )
}

interface ToggleProps {
  item: ToggleGroupItem
  state: ToggleGroupState
  size: 'sm' | 'md' | 'lg'
}

function Toggle({ item, state, size }: ToggleProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { buttonProps, isSelected, isDisabled } = useToggleButtonGroupItem(
    { id: item.key, isDisabled: item.isDisabled, 'aria-label': item['aria-label'], onPressStart },
    state,
    ref,
  )
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  const toggle = (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={toggleGroup({ size, isIconOnly: item.isIconOnly }).item()}
      data-selected={isSelected}
      data-hover={isHovered}
      data-pop={pop}
      data-focus-visible={isFocusVisible}
      data-disabled={isDisabled}
    >
      <IconSlot icon={item.icon} />
      {item.isIconOnly ? null : item.title}
    </button>
  )

  return item.isIconOnly ? <Tooltip content={item['aria-label']}>{toggle}</Tooltip> : toggle
}
