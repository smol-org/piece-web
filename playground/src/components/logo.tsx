// The same drawing as docs/logo-light.svg, with colors that follow the theme.
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={className}>
      <rect width="46" height="46" rx="9" fill="currentColor" />
      <rect y="50" width="46" height="46" rx="9" fill="currentColor" />
      <rect x="54.5" y="4.5" width="37" height="37" rx="4.5" fill="none" strokeWidth="9" className="stroke-primary" />
    </svg>
  )
}
