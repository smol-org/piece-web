import type { ReactNode } from 'react'

export interface DroppedFile {
  file: File
  // Relative path including folders when a whole folder was dropped,
  // e.g. "world/region/r.0.0.mca". Just the file name otherwise.
  path: string
}

export type RejectionReason = 'type' | 'size' | 'count'

export interface RejectedFile extends DroppedFile {
  reason: RejectionReason
}

export type DropzoneVariant = 'area' | 'overlay'

export interface DropzoneControls {
  openFilePicker: () => void
}

export interface DropzoneProps {
  // Only the files that pass every limit. Not called when none do.
  onDrop: (files: DroppedFile[]) => void
  // The files that were turned away, each with its reason.
  onReject?: (files: RejectedFile[]) => void
  // "area" is a dashed box with a browse button. "overlay" wraps children and
  // only shows a drop hint while something is dragged over them.
  variant?: DropzoneVariant
  // As a function it gets a way to open the file dialog, for a button of your own. An overlay
  // has no browse button, so without one a keyboard can't add files.
  children?: ReactNode | ((controls: DropzoneControls) => ReactNode)
  // Passed to the file input, e.g. "image/*".
  accept?: string
  // In bytes, per file.
  maxSize?: number
  // Per drop. With files already picked, pass how many more fit.
  maxFiles?: number
  allowsMultiple?: boolean
  allowsDirectories?: boolean
  isDisabled?: boolean
  label?: ReactNode
  description?: ReactNode
  // Shown in the overlay while dragging.
  dropLabel?: ReactNode
  className?: string
}
