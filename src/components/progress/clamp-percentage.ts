export function clampPercentage(value: number, minValue: number, maxValue: number) {
  if (maxValue <= minValue) return 0
  const clamped = Math.min(maxValue, Math.max(minValue, value))
  return ((clamped - minValue) / (maxValue - minValue)) * 100
}
