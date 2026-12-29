import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { mergeProps, useButton, useFocusRing, useHover, VisuallyHidden } from 'react-aria'
import { cn } from '@/utils/cn'
import { Icon } from '@/components/icon'
import { CheckIcon, CopyIcon, EyeIcon, EyeOffIcon } from '@/icons'
import { copyToClipboard } from './copy-to-clipboard'
import { snippet } from './snippet.styles'
import type { SnippetProps } from './snippet.types'

type SnippetStyles = ReturnType<typeof snippet>

function IconButton(props: { label: string; onPress: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ onPress: props.onPress, 'aria-label': props.label }, ref)
  const { hoverProps, isHovered } = useHover({})
  const { focusProps, isFocusVisible } = useFocusRing()
  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={props.className}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      {props.children}
    </button>
  )
}

function MaskToggle({ isRevealed, onToggle, styles }: { isRevealed: boolean; onToggle: () => void; styles: SnippetStyles }) {
  return (
    <IconButton label={isRevealed ? 'Hide' : 'Show'} onPress={onToggle} className={styles.button()}>
      <Icon icon={isRevealed ? EyeOffIcon : EyeIcon} />
    </IconButton>
  )
}

export function Snippet(props: SnippetProps) {
  const { children, symbol, variant, color, size, isMasked = false, hideCopyButton = false, onCopy, className } = props
  const styles = snippet({ variant, color, size })
  const [copied, setCopied] = useState(false)
  const [isRevealed, setIsRevealed] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  const copy = async () => {
    try {
      await copyToClipboard(children)
    } catch {
      return
    }
    onCopy?.(children)
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  const hidden = isMasked && !isRevealed

  return (
    <div className={cn(styles.base(), className)}>
      {symbol ? <span className={styles.symbol()}>{symbol}</span> : null}
      <span className={styles.text()}>
        {hidden ? (
          <>
            <span aria-hidden="true">{'•'.repeat(Math.min(children.length, 16))}</span>
            <VisuallyHidden>Hidden value</VisuallyHidden>
          </>
        ) : (
          children
        )}
      </span>
      {isMasked ? <MaskToggle isRevealed={isRevealed} onToggle={() => setIsRevealed((v) => !v)} styles={styles} /> : null}
      {hideCopyButton ? null : (
        <IconButton label={copied ? 'Copied' : 'Copy'} onPress={() => void copy()} className={styles.button()}>
          <Icon icon={copied ? CheckIcon : CopyIcon} />
        </IconButton>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied to clipboard' : ''}
      </span>
    </div>
  )
}
