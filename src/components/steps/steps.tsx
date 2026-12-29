import { useRef } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, VisuallyHidden } from 'react-aria'
import { Icon } from '@/components/icon'
import { CheckIcon } from '@/icons'
import { cn } from '@/utils/cn'
import { usePressPop } from '@/utils/use-press-pop'
import { steps } from './steps.styles'
import type { StepItem, StepsProps } from './steps.types'

type StepState = 'done' | 'current' | 'next'

export function Steps(props: StepsProps) {
  const { items, current, onChange, className } = props
  const styles = steps()

  return (
    <ol aria-label={props['aria-label']} className={cn(styles.base(), className)}>
      {items.map((item, index) => {
        const state = index < current ? 'done' : index === current ? 'current' : 'next'

        return (
          <li key={index} className={styles.item()} aria-current={state === 'current' ? 'step' : undefined}>
            {state === 'done' && onChange ? (
              <StepButton item={item} index={index} onPress={() => onChange(index)} />
            ) : (
              <div className={styles.step()}>
                <StepContent item={item} index={index} state={state} />
              </div>
            )}
            {index < items.length - 1 ? <span className={styles.line()} data-done={state === 'done'} aria-hidden="true" /> : null}
          </li>
        )
      })}
    </ol>
  )
}

function StepButton({ item, index, onPress }: { item: StepItem; index: number; onPress: () => void }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { onPressStart, 'data-pop': pop } = usePressPop()
  const { buttonProps } = useButton({ onPress, onPressStart }, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={cn(steps().step(), 'cursor-pointer')}
      data-focus-visible={isFocusVisible}
    >
      <StepContent item={item} index={index} state="done" pop={pop} isHovered={isHovered} />
    </button>
  )
}

interface StepContentProps {
  item: StepItem
  index: number
  state: StepState
  pop?: 'a' | 'b'
  isHovered?: boolean
}

function StepContent({ item, index, state, pop, isHovered }: StepContentProps) {
  const styles = steps()

  return (
    <>
      <span className={styles.circle()} data-state={state} data-pop={pop} aria-hidden="true">
        {state === 'done' ? <Icon icon={CheckIcon} size={14} /> : index + 1}
      </span>
      <span className={styles.text()}>
        <span className={styles.title()} data-state={state} data-hover={isHovered}>
          {item.title}
        </span>
        {state === 'done' ? <VisuallyHidden elementType="span">, done</VisuallyHidden> : null}
        {item.description ? <span className={styles.description()}>{item.description}</span> : null}
      </span>
    </>
  )
}
