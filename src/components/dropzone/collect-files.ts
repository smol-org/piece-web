import { isDirectoryDropItem, isFileDropItem } from 'react-aria'
import type { DirectoryDropItem, DropItem } from 'react-aria'
import type { DroppedFile } from './dropzone.types'

async function walk(dir: DirectoryDropItem, prefix: string, out: DroppedFile[]) {
  for await (const entry of dir.getEntries()) {
    const path = `${prefix}${entry.name}`
    if (isFileDropItem(entry)) out.push({ file: await entry.getFile(), path })
    else if (isDirectoryDropItem(entry)) await walk(entry, `${path}/`, out)
  }
}

export async function collectFiles(items: DropItem[], allowsDirectories: boolean) {
  const out: DroppedFile[] = []
  for (const item of items) {
    if (isFileDropItem(item)) out.push({ file: await item.getFile(), path: item.name })
    else if (allowsDirectories && isDirectoryDropItem(item)) await walk(item, `${item.name}/`, out)
  }
  return out
}
