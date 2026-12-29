import { useId, useRef, useState } from 'react'
import { mergeProps, useButton, useColorArea, useColorField, useColorSlider, useFocusRing, useHover, useLocale } from 'react-aria'
import { parseColor, useColorAreaState, useColorFieldState, useColorSliderState } from 'react-stately'
import type { Color } from 'react-stately'
import { cn } from '@/utils/cn'
import { colorPicker } from './color-picker.styles'
import type { ColorPickerProps } from './color-picker.types'

type Styles = ReturnType<typeof colorPicker>

function toHex(color: Color) {
  return color.toString('hex').toLowerCase()
}

function tryParse(value: string | undefined) {
  if (!value) return null
  try {
    return parseColor(value).toFormat('hsb')
  } catch {
    return null
  }
}

export function ColorPicker(props: ColorPickerProps) {
  const { value, defaultValue = '#3b82f6', onChange, onChangeEnd, swatches, label, showInput = true, isDisabled, className } = props

  // Kept in HSB rather than derived from the hex every render, otherwise the
  // hue snaps to red whenever saturation or brightness hits zero.
  const [color, setColor] = useState<Color>(() => tryParse(value ?? defaultValue) ?? parseColor('#3b82f6').toFormat('hsb'))
  const [lastValue, setLastValue] = useState(value)
  if (value !== lastValue) {
    setLastValue(value)
    const next = tryParse(value)
    if (next && toHex(next) !== toHex(color)) setColor(next)
  }

  const update = (next: Color) => {
    const hsb = next.toFormat('hsb')
    setColor(hsb)
    if (toHex(hsb) !== toHex(color)) onChange?.(toHex(hsb))
  }
  const commit = (next: Color) => onChangeEnd?.(toHex(next))

  const styles = colorPicker({ isDisabled })
  const hex = toHex(color)
  const labelId = useId()

  return (
    <div role="group" aria-labelledby={label ? labelId : undefined} className={cn(styles.base(), className)}>
      {label ? (
        <span id={labelId} className={styles.label()}>
          {label}
        </span>
      ) : null}
      <Area color={color} onChange={update} onChangeEnd={commit} isDisabled={isDisabled} styles={styles} />
      <Hue color={color} onChange={update} onChangeEnd={commit} isDisabled={isDisabled} styles={styles} />
      {showInput ? (
        <div className={styles.fieldRow()}>
          <div className={styles.preview()} style={{ backgroundColor: hex }} aria-hidden />
          <HexField
            key={hex}
            hex={hex}
            isDisabled={isDisabled}
            styles={styles}
            onCommit={(next) => {
              update(next)
              commit(next)
            }}
          />
        </div>
      ) : null}
      {swatches?.length ? (
        <div className={styles.swatches()}>
          {swatches.map((s) => {
            const parsed = tryParse(s)
            if (!parsed) return null
            return (
              <Swatch
                key={s}
                hex={toHex(parsed)}
                isSelected={toHex(parsed) === hex}
                isDisabled={isDisabled}
                styles={styles}
                onPress={() => {
                  update(parsed)
                  commit(parsed)
                }}
              />
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

interface PartProps {
  color: Color
  onChange: (c: Color) => void
  onChangeEnd: (c: Color) => void
  isDisabled?: boolean
  styles: Styles
}

function Area({ color, onChange, onChangeEnd, isDisabled, styles }: PartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const inputXRef = useRef<HTMLInputElement>(null)
  const inputYRef = useRef<HTMLInputElement>(null)
  const state = useColorAreaState({
    value: color,
    onChange,
    onChangeEnd,
    xChannel: 'saturation',
    yChannel: 'brightness',
    isDisabled,
  })
  const { colorAreaProps, thumbProps, xInputProps, yInputProps } = useColorArea(
    { containerRef, inputXRef, inputYRef, xChannel: 'saturation', yChannel: 'brightness', isDisabled },
    state,
  )
  const { focusProps, isFocusVisible } = useFocusRing({ within: true })

  return (
    <div {...colorAreaProps} ref={containerRef} className={styles.area()}>
      <div
        {...mergeProps(thumbProps, focusProps)}
        className={styles.areaThumb()}
        style={{ ...thumbProps.style, backgroundColor: state.getDisplayColor().toString('css') }}
        data-dragging={state.isDragging}
        data-focus-visible={isFocusVisible}
      >
        <input ref={inputXRef} {...xInputProps} />
        <input ref={inputYRef} {...yInputProps} />
      </div>
    </div>
  )
}

function Hue({ color, onChange, onChangeEnd, isDisabled, styles }: PartProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { locale } = useLocale()
  const state = useColorSliderState({ channel: 'hue', value: color, onChange, onChangeEnd, isDisabled, locale })
  const { trackProps, thumbProps, inputProps } = useColorSlider(
    { channel: 'hue', trackRef, inputRef, isDisabled, 'aria-label': 'Hue' },
    state,
  )
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <div {...trackProps} ref={trackRef} className={styles.hueTrack()}>
      <div
        {...thumbProps}
        className={styles.hueThumb()}
        style={{ ...thumbProps.style, backgroundColor: state.getDisplayColor().toString('css') }}
        data-dragging={state.isThumbDragging(0)}
        data-focus-visible={isFocusVisible}
      >
        <input ref={inputRef} {...mergeProps(inputProps, focusProps)} />
      </div>
    </div>
  )
}

// Uncontrolled while typing so half-typed values aren't fought over. The
// parent keys it on the current hex, which resets it when the color changes
// anywhere else.
function HexField({
  hex,
  onCommit,
  isDisabled,
  styles,
}: {
  hex: string
  onCommit: (c: Color) => void
  isDisabled?: boolean
  styles: Styles
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const state = useColorFieldState({
    defaultValue: hex,
    isDisabled,
    onChange: (c) => {
      if (c && toHex(c) !== hex) onCommit(c)
    },
  })
  const { inputProps } = useColorField({ 'aria-label': 'Hex color', isDisabled }, state, inputRef)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing({ isTextInput: true })

  // react-aria only commits on blur, Enter is what people actually press.
  const enterProps = {
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') state.commit()
    },
  }

  return (
    <input
      {...mergeProps(inputProps, hoverProps, focusProps, enterProps)}
      ref={inputRef}
      className={styles.input()}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
      data-invalid={state.displayValidation.isInvalid || undefined}
    />
  )
}

function Swatch({
  hex,
  isSelected,
  onPress,
  isDisabled,
  styles,
}: {
  hex: string
  isSelected: boolean
  onPress: () => void
  isDisabled?: boolean
  styles: Styles
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps, isPressed } = useButton({ onPress, isDisabled, 'aria-label': hex }, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()

  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={styles.swatch()}
      style={{ backgroundColor: hex }}
      aria-pressed={isSelected}
      data-selected={isSelected}
      data-hover={isHovered}
      data-pressed={isPressed}
      data-focus-visible={isFocusVisible}
    />
  )
}
