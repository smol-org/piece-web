import { MoonIcon, SunIcon } from '@/icons'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'

interface ThemeToggleProps {
  isDark: boolean
  onToggle: () => void
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <Button isIconOnly variant="light" color="default" aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onPress={onToggle}>
      <Icon icon={isDark ? SunIcon : MoonIcon} size={18} />
    </Button>
  )
}
