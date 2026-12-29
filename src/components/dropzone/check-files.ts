import { matchesAccept } from './matches-accept'
import type { DroppedFile, RejectedFile, RejectionReason } from './dropzone.types'

interface Limits {
  accept?: string
  maxSize?: number
  maxFiles?: number
}

export function checkFiles(files: DroppedFile[], { accept, maxSize, maxFiles = Infinity }: Limits) {
  const accepted: DroppedFile[] = []
  const rejected: RejectedFile[] = []
  for (const dropped of files) {
    let reason: RejectionReason | null = null
    if (!matchesAccept(dropped.file, accept)) reason = 'type'
    else if (maxSize !== undefined && dropped.file.size > maxSize) reason = 'size'
    // Last, so a file that's refused anyway doesn't use up a place
    else if (accepted.length >= maxFiles) reason = 'count'

    if (reason) rejected.push({ ...dropped, reason })
    else accepted.push(dropped)
  }
  return { accepted, rejected }
}
