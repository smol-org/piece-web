import { useId, useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover } from 'react-aria'
import { IconSlot } from '@/components/icon'
import { cn } from '@/utils/cn'
import { listRow } from './list-row.styles'
import type { ListRowProps } from './list-row.types'

// One line of a list, for things that don't have the columns a Table wants. Goes inside a <ul> or <ol>.
export function ListRow(props: ListRowProps) {
  const { title, description, icon, startContent, endContent, onPress, isSelected, className } = props
  const titleId = useId()
  const descriptionId = useId()
  const { hoverProps, isHovered } = useHover({ isDisabled: !onPress })
  const styles = listRow()

  return (
    <li {...hoverProps} className={cn(styles.base(), className)} data-hover={isHovered} data-selected={isSelected}>
      {onPress ? (
        <RowButton
          onPress={onPress}
          isSelected={isSelected}
          titleId={titleId}
          descriptionId={description ? descriptionId : undefined}
          className={styles.press()}
        />
      ) : null}
      {icon ? (
        <span className={styles.icon()} aria-hidden="true">
          <IconSlot icon={icon} size={18} />
        </span>
      ) : null}
      {startContent}
      <div className={styles.text()}>
        <span id={titleId} className={styles.title()}>
          {title}
        </span>
        {description ? (
          <span id={descriptionId} className={styles.description()}>
            {description}
          </span>
        ) : null}
      </div>
      {endContent ? <div className={styles.end()}>{endContent}</div> : null}
    </li>
  )
}

interface RowButtonProps {
  onPress: () => void
  isSelected: boolean | undefined
  titleId: string
  descriptionId: string | undefined
  className: string
}

function RowButton({ onPress, isSelected, titleId, descriptionId, className }: RowButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton(
    { onPress, 'aria-labelledby': titleId, 'aria-describedby': descriptionId, 'aria-pressed': isSelected },
    ref,
  )
  const { focusProps, isFocusVisible } = useFocusRing()

  return <button {...mergeProps(buttonProps, focusProps)} ref={ref} className={className} data-focus-visible={isFocusVisible} />
}
