import { useState } from 'react'
import { Button } from '@/components/button'
import { Dropzone } from '@/components/dropzone'
import type { DroppedFile, RejectedFile, RejectionReason } from '@/components/dropzone'
import { boolProp, defineDemo, enumProp, numberProp, textProp } from '../lib/demo'

const reasons: Record<RejectionReason, string> = {
  type: 'not a type this takes',
  size: 'too big',
  count: 'one too many',
}

export const dropzoneDemo = defineDemo({
  component: 'Dropzone',
  description: 'Takes files and folders by drag and drop or a file dialog. Overlay covers a whole region while dragging.',
  hook: 'useDrop',
  accessibility: 'The overlay has no browse button of its own. Give it one with openFilePicker, or a keyboard has no way to add files.',
  props: {
    variant: enumProp(['area', 'overlay'], 'area'),
    accept: textProp(''),
    maxSize: numberProp(0, 0, 1_000_000_000, { initial: 1_000_000 }),
    maxFiles: numberProp(0, 0, 100, { initial: 3 }),
    allowsDirectories: boolProp(false, { initial: true }),
    isDisabled: boolProp(),
  },
  examples: [],
  code: (values) =>
    `<Dropzone${values.variant !== 'area' ? `\n  variant="${values.variant}"` : ''}\n  onDrop={(files) => upload(files)}\n  onReject={(files) => explain(files)}${values.accept ? `\n  accept="${values.accept}"` : ''}${values.maxSize ? `\n  maxSize={${values.maxSize}}` : ''}${values.maxFiles ? `\n  maxFiles={${values.maxFiles}}` : ''}${values.allowsDirectories ? '\n  allowsDirectories' : ''}${values.isDisabled ? '\n  isDisabled' : ''}${values.variant === 'overlay' ? '\n>\n  {({ openFilePicker }) => <FileList onUpload={openFilePicker} />}\n</Dropzone>' : '\n/>'}`,
  Preview: function DropzonePreview({ values }) {
    const [files, setFiles] = useState<DroppedFile[]>([])
    const [rejected, setRejected] = useState<RejectedFile[]>([])
    const shared = {
      onDrop: setFiles,
      onReject: setRejected,
      accept: values.accept || undefined,
      maxSize: values.maxSize || undefined,
      maxFiles: values.maxFiles || undefined,
      allowsDirectories: values.allowsDirectories,
      isDisabled: values.isDisabled,
    }
    return (
      <div className="w-96">
        {values.variant === 'area' ? (
          <Dropzone {...shared} />
        ) : (
          <Dropzone {...shared} variant="overlay">
            {({ openFilePicker }) => (
              <div className="flex h-48 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-content1 text-sm text-foreground/60">
                Drag files anywhere over this box
                <Button size="sm" variant="faded" isDisabled={values.isDisabled} onPress={openFilePicker}>
                  Upload
                </Button>
              </div>
            )}
          </Dropzone>
        )}
        <ul className="scrollbar mt-3 max-h-32 overflow-auto text-left text-xs text-foreground/60">
          {files.map((file) => (
            <li key={file.path}>
              {file.path} ({file.file.size} bytes)
            </li>
          ))}
          {rejected.map((file) => (
            <li key={file.path} className="text-danger">
              {file.path}: {reasons[file.reason]}
            </li>
          ))}
        </ul>
      </div>
    )
  },
})
