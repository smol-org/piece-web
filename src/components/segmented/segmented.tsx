import { useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useRadio, useRadioGroup, VisuallyHidden } from 'react-aria'
import { useRadioGroupState } from 'react-stately'
import type { RadioGroupState } from 'react-stately'
import { cn } from '@/utils/cn'
import { useGlide } from '@/utils/use-glide'
import { IconSlot } from '@/components/icon'
import { Tooltip } from '@/components/tooltip'
import { segmented } from './segmented.styles'
import type { SegmentedItem, SegmentedProps } from './segmented.types'

export function Segmented<T extends string>(props: SegmentedProps<T>) {
  const { items, value, defaultValue, onChange, size = 'md', fullWidth, isDisabled, className } = props

  const groupProps = {
    'aria-label': props['aria-label'],
    'aria-labelledby': props['aria-labelledby'],
    orientation: 'horizontal' as const,
    isDisabled,
    value,
    defaultValue,
    onChange: (picked: string) => {
      const item = items.find(({ key }) => key === picked)
      if (item) onChange?.(item.key)
    },
  }
  const state = useRadioGroupState(groupProps)
  const { radioGroupProps } = useRadioGroup(groupProps, state)

  const ref = useRef<HTMLDivElement>(null)
  const highlight = useGlide(ref, state.selectedValue, items.map(({ key }) => key).join('\n'))
  const styles = segmented({ size, fullWidth })

  return (
    <div {...radioGroupProps} ref={ref} className={cn(styles.base(), className)}>
      {highlight ? <span {...highlight} className={styles.highlight()} aria-hidden="true" /> : null}
      {items.map((item) => (
        <Segment key={item.key} item={item} state={state} size={size} />
      ))}
    </div>
  )
}

interface SegmentProps {
  item: SegmentedItem
  state: RadioGroupState
  size: 'sm' | 'md' | 'lg'
}

function Segment({ item, state, size }: SegmentProps) {
  const ref = useRef<HTMLInputElement>(null)
  const title = item.isIconOnly ? null : item.title
  const { inputProps, isSelected, isDisabled } = useRadio(
    { value: item.key, isDisabled: item.isDisabled, 'aria-label': item['aria-label'], children: title },
    state,
    ref,
  )
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  const segment = (
    <label
      {...hoverProps}
      className={segmented({ size, isIconOnly: item.isIconOnly }).item()}
      data-selected={isSelected}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
      data-disabled={isDisabled}
    >
      <VisuallyHidden>
        <input {...mergeProps(inputProps, focusProps)} ref={ref} />
      </VisuallyHidden>
      <IconSlot icon={item.icon} />
      {title}
    </label>
  )

  return item.isIconOnly ? <Tooltip content={item['aria-label']}>{segment}</Tooltip> : segment
}
