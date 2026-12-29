import { cn } from '@/utils/cn'
import { kbd } from './kbd.styles'
import type { KbdProps } from './kbd.types'

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent)

// Same labels as piece-native's Kbd, so a shortcut reads the same in both libraries.
function keyLabel(key: string) {
  switch (key) {
    case 'secondary':
      return isMac ? '\u2318' : 'Ctrl'
    case 'cmd':
    case 'platform':
      return isMac ? '\u2318' : 'Super'
    case 'ctrl':
      return isMac ? '\u2303' : 'Ctrl'
    case 'alt':
      return isMac ? '\u2325' : 'Alt'
    case 'shift':
      return isMac ? '\u21e7' : 'Shift'
    case 'enter':
      return '\u21b5'
    case 'escape':
      return 'Esc'
    case 'backspace':
      return '\u232b'
    case 'delete':
      return 'Del'
    case 'tab':
      return 'Tab'
    case 'space':
      return 'Space'
    case 'up':
      return '\u2191'
    case 'down':
      return '\u2193'
    case 'left':
      return '\u2190'
    case 'right':
      return '\u2192'
    default:
      return key.toUpperCase()
  }
}

export function Kbd({ keys, className }: KbdProps) {
  const styles = kbd()
  const parts = keys.split('-').filter((key) => key !== '')

  return (
    <kbd className={cn(styles.base(), className)}>
      {parts.map((key, index) => (
        <kbd key={index} className={styles.key()}>
          {keyLabel(key)}
        </kbd>
      ))}
    </kbd>
  )
}
