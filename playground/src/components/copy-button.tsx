import { useEffect, useState } from 'react'
import { CheckIcon, CopyIcon } from '@/icons'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { copyToClipboard } from '@/components/snippet'

interface CopyButtonProps {
  text: string
  className?: string
}

export function CopyButton({ text, className }: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) return
    const timer = setTimeout(() => setIsCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [isCopied])

  return (
    <Button
      isIconOnly
      size="sm"
      variant="light"
      color="default"
      aria-label={isCopied ? 'Copied' : 'Copy code'}
      className={className}
      onPress={() => void copyToClipboard(text).then(() => setIsCopied(true))}
    >
      <Icon icon={isCopied ? CheckIcon : CopyIcon} size={16} />
    </Button>
  )
}
