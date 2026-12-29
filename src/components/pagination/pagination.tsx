import { useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover } from 'react-aria'
import { cn } from '@/utils/cn'
import { getPaginationRange } from './get-pagination-range'
import { pagination } from './pagination.styles'
import type { PaginationProps } from './pagination.types'
import { Icon } from '@/components/icon'
import { ChevronLeftIcon, ChevronRightIcon } from '@/icons'

export function Pagination(props: PaginationProps) {
  const { total, page, onChange, siblings = 1, isDisabled, className } = props

  const styles = pagination()
  const range = getPaginationRange(page, total, siblings)

  return (
    <nav aria-label="Pagination" className={cn(styles.base(), className)}>
      <PageButton
        aria-label="Previous page"
        isDisabled={isDisabled || page <= 1}
        onPress={() => onChange(page - 1)}
        styles={styles}
      >
        <Icon icon={ChevronLeftIcon} />
      </PageButton>
      {range.map((item) =>
        typeof item === 'number' ? (
          <PageButton
            key={item}
            isSelected={item === page}
            isDisabled={isDisabled}
            onPress={() => onChange(item)}
            aria-label={`Page ${item}`}
            aria-current={item === page ? 'page' : undefined}
            styles={styles}
          >
            {item}
          </PageButton>
        ) : (
          <span key={item} className={styles.ellipsis()}>
            &#8230;
          </span>
        ),
      )}
      <PageButton
        aria-label="Next page"
        isDisabled={isDisabled || page >= total}
        onPress={() => onChange(page + 1)}
        styles={styles}
      >
        <Icon icon={ChevronRightIcon} />
      </PageButton>
    </nav>
  )
}

interface PageButtonProps {
  children: React.ReactNode
  isSelected?: boolean
  isDisabled?: boolean
  onPress: () => void
  'aria-label': string
  'aria-current'?: 'page'
  styles: ReturnType<typeof pagination>
}

function PageButton({ children, isSelected, isDisabled, onPress, styles, ...ariaProps }: PageButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps, isPressed } = useButton({ ...ariaProps, onPress, isDisabled }, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={styles.item()}
      data-hover={isHovered}
      data-pressed={isPressed}
      data-selected={isSelected}
      data-focus-visible={isFocusVisible}
      data-disabled={isDisabled}
    >
      {children}
    </button>
  )
}
