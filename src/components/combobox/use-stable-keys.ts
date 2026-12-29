import { useState } from 'react'

// react-stately compares the value by identity and wipes the typed text when it changes, so an
// app passing a new array with the same keys on each render could never be typed in.
export function useStableKeys<V>(value: V): V {
  const [stable, setStable] = useState(value)
  if (Object.is(stable, value)) return stable
  if (Array.isArray(stable) && Array.isArray(value) && isSameList(stable, value)) return stable
  setStable(value)
  return value
}

function isSameList(a: unknown[], b: unknown[]) {
  return a.length === b.length && a.every((item, index) => Object.is(item, b[index]))
}
