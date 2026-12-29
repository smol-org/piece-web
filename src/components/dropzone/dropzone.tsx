import { useRef } from 'react'
import { mergeProps, useButton, useDrop, useFocusRing, useHover } from 'react-aria'
import { cn } from '@/utils/cn'
import { collectFiles } from './collect-files'
import { checkFiles } from './check-files'
import { dropzone } from './dropzone.styles'
import type { DroppedFile, DropzoneProps } from './dropzone.types'

type DropzoneStyles = ReturnType<typeof dropzone>

function BrowseButton({ onPress, styles, isDisabled }: { onPress: () => void; styles: DropzoneStyles; isDisabled: boolean }) {
  const ref = useRef<HTMLButtonElement>(null)
  const { buttonProps } = useButton({ onPress, isDisabled }, ref)
  const { hoverProps, isHovered } = useHover({ isDisabled })
  const { focusProps, isFocusVisible } = useFocusRing()
  return (
    <button
      {...mergeProps(buttonProps, hoverProps, focusProps)}
      ref={ref}
      className={styles.browse()}
      data-hover={isHovered}
      data-focus-visible={isFocusVisible}
    >
      browse
    </button>
  )
}

export function Dropzone(props: DropzoneProps) {
  const {
    onDrop,
    onReject,
    variant = 'area',
    children,
    accept,
    maxSize,
    maxFiles,
    allowsMultiple = true,
    allowsDirectories = false,
    isDisabled = false,
    label = 'Drop files here',
    description,
    dropLabel = 'Drop to upload',
    className,
  } = props
  const styles = dropzone({ isDisabled })
  const ref = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const take = (files: DroppedFile[]) => {
    const { accepted, rejected } = checkFiles(files, { accept, maxSize, maxFiles: allowsMultiple ? maxFiles : 1 })
    if (accepted.length) onDrop(accepted)
    if (rejected.length) onReject?.(rejected)
  }

  const { dropProps, isDropTarget } = useDrop({
    ref,
    isDisabled,
    // DragTypes can only be asked about specific mime types, not listed, so
    // accept any drag and let collectFiles ignore anything that isn't a file.
    getDropOperation: () => 'copy',
    onDrop: async (e) => take(await collectFiles(e.items, allowsDirectories)),
  })

  const openFilePicker = () => inputRef.current?.click()
  const content = typeof children === 'function' ? children({ openFilePicker }) : children

  const input = (
    <input
      ref={inputRef}
      type="file"
      className="sr-only"
      tabIndex={-1}
      aria-hidden="true"
      accept={accept}
      multiple={allowsMultiple}
      disabled={isDisabled}
      onChange={(e) => {
        take([...(e.target.files ?? [])].map((file) => ({ file, path: file.name })))
        e.target.value = ''
      }}
    />
  )

  if (variant === 'overlay') {
    return (
      <div {...dropProps} ref={ref} className={cn(styles.base(), className)} data-drop-target={isDropTarget}>
        {content}
        {input}
        {isDropTarget ? <div className={styles.overlay()}>{dropLabel}</div> : null}
      </div>
    )
  }

  return (
    <div
      {...dropProps}
      ref={ref}
      className={cn('group', styles.base(), className)}
      data-drop-target={isDropTarget}
    >
      <div className={styles.area()}>
        {content}
        <p className={styles.label()}>
          {label} or <BrowseButton onPress={openFilePicker} styles={styles} isDisabled={isDisabled} />
        </p>
        {description ? <p className={styles.description()}>{description}</p> : null}
      </div>
      {input}
    </div>
  )
}
