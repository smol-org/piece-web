import { useEffect, useState } from 'react'

const storageKey = 'piece-playground-theme'

export function useTheme() {
  const [isDark, setIsDark] = useState(() => localStorage.getItem(storageKey) === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem(storageKey, isDark ? 'dark' : 'light')
  }, [isDark])

  return { isDark, toggleTheme: () => setIsDark((current) => !current) }
}
