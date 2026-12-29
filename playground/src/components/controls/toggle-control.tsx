import { Switch } from '@/components/switch'

interface ToggleControlProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function ToggleControl({ label, checked, onChange }: ToggleControlProps) {
  return (
    <Switch isSelected={checked} onChange={onChange} size="sm">
      {label}
    </Switch>
  )
}
