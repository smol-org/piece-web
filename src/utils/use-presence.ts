import { useEffect, useState } from 'react'

// react-aria unmounts an overlay the moment it closes. This keeps it mounted
// for its exit animation, which is styled with data-[exiting=true].
export function usePresence(isOpen: boolean, exitDuration: number) {
  const [isMounted, setIsMounted] = useState(isOpen)

  if (isOpen && !isMounted) {
    setIsMounted(true)
  }

  useEffect(() => {
    if (isOpen || !isMounted) return
    const timer = setTimeout(() => setIsMounted(false), exitDuration)
    return () => clearTimeout(timer)
  }, [isOpen, isMounted, exitDuration])

  return { isMounted: isOpen || isMounted, isExiting: !isOpen && isMounted }
}
