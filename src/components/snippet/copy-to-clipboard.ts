// navigator.clipboard only exists in secure contexts, and self hosted apps
// are often opened over plain http on a LAN address. It can also reject when
// permission is denied. Fall back to the old execCommand route either way.
export async function copyToClipboard(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch {
      // fall through
    }
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  // An open dialog takes focus back from anything outside of it, and then nothing is selected
  const focused = document.activeElement
  const parent = focused?.closest('[role="dialog"], [role="alertdialog"]') ?? document.body
  parent.appendChild(textarea)
  textarea.select()
  try {
    if (!document.execCommand('copy')) throw new Error('Copy failed')
  } finally {
    textarea.remove()
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true })
  }
}
