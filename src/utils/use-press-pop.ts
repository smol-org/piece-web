import { useState } from 'react'

// The pop plays to the end even after release, so it can't hang off
// data-pressed. Alternating between two identical keyframes restarts it on
// every press. Pair with `pressPop` from styles/motion.ts.
export function usePressPop() {
  const [pop, setPop] = useState<'a' | 'b'>()
  return {
    onPressStart: () => setPop((current) => (current === 'a' ? 'b' : 'a')),
    'data-pop': pop,
  }
}
