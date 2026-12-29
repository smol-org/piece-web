import { useRef } from 'react'
import { mergeProps, useFocusRing, useHover, useNumberFormatter, useSlider, useSliderThumb, VisuallyHidden } from 'react-aria'
import { useSliderState } from 'react-stately'
import { cn } from '@/utils/cn'
import { slider } from './slider.styles'
import type { SliderProps } from './slider.types'

export function Slider(props: SliderProps) {
  const { label, showOutput = true, formatOptions, className, ...ariaProps } = props

  const numberFormatter = useNumberFormatter(formatOptions)
  const state = useSliderState({ ...ariaProps, numberFormatter })

  const trackRef = useRef<HTMLDivElement>(null)
  const { groupProps, trackProps, labelProps, outputProps } = useSlider({ ...ariaProps, label }, state, trackRef)

  const orientation = ariaProps.orientation ?? 'horizontal'
  const styles = slider({ orientation, isDisabled: state.isDisabled })
  const filled = `calc(0.625rem + (100% - 1.25rem) * ${state.getThumbPercent(0)})`

  return (
    <div {...groupProps} className={cn(styles.base(), className)}>
      {label || showOutput ? (
        <div className={styles.labelRow()}>
          {label ? (
            <label {...labelProps} className={styles.label()}>
              {label}
            </label>
          ) : null}
          {showOutput ? (
            <output {...outputProps} className={styles.output()}>
              {state.getThumbValueLabel(0)}
            </output>
          ) : null}
        </div>
      ) : null}
      {/* The thumb travels along an inner rail inset by half its width, so at
          0 and 100 it sits inside the track instead of hanging off the edge.
          Pointer handlers stay on the full track, the hook measures the rail. */}
      <div {...trackProps} className={styles.track()}>
        <div className={styles.baseTrack()} />
        <div
          className={styles.filledTrack()}
          style={orientation === 'vertical' ? { height: filled } : { width: filled }}
        />
        <div ref={trackRef} className={styles.rail()}>
          <Thumb index={0} state={state} trackRef={trackRef} styles={styles} />
        </div>
      </div>
    </div>
  )
}

interface ThumbProps {
  index: number
  state: ReturnType<typeof useSliderState>
  trackRef: React.RefObject<HTMLDivElement | null>
  styles: ReturnType<typeof slider>
}

function Thumb({ index, state, trackRef, styles }: ThumbProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const { thumbProps, inputProps, isDragging } = useSliderThumb({ index, trackRef, inputRef }, state)
  const { hoverProps, isHovered } = useHover({ isDisabled: state.isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <div
      {...mergeProps(thumbProps, hoverProps)}
      className={styles.thumb()}
      style={{ ...thumbProps.style, position: 'absolute' }}
      data-hover={isHovered}
      data-dragging={isDragging}
      data-focus-visible={isFocusVisible}
    >
      <VisuallyHidden>
        <input {...mergeProps(inputProps, focusProps)} ref={inputRef} />
      </VisuallyHidden>
    </div>
  )
}
