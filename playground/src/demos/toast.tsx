import { TrashIcon } from '@/icons'
import { Button } from '@/components/button'
import { addToast, ToastProvider, toastPromise, updateToast } from '@/components/toast'
import { defineDemo, enumProp } from '../lib/demo'

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

function save(succeeds: boolean) {
  const work = wait(2000).then(() => {
    if (!succeeds) throw new Error('Port 25565 is already in use')
  })
  toastPromise(work, {
    loading: { title: 'Starting the server' },
    success: { title: 'Server is running' },
    error: (error) => ({
      title: "Couldn't start the server",
      description: error instanceof Error ? error.message : undefined,
      action: { label: 'Retry', onPress: () => save(true) },
    }),
  })
}

async function install() {
  const id = addToast({ title: 'Installing modpack', description: '0 of 120 files', isLoading: true })
  for (const done of [40, 80, 120]) {
    await wait(800)
    updateToast(id, { title: 'Installing modpack', description: `${done} of 120 files`, isLoading: true })
  }
  updateToast(id, { title: 'Modpack installed', color: 'success' })
}

const samples = [
  () => addToast({ title: 'Added Create', color: 'success' }),
  () => addToast({ title: 'Almost out of memory', description: '7.6 of 8 GB in use', color: 'warning' }),
  () => addToast({ title: "Couldn't save", description: 'The panel stopped answering', color: 'danger' }),
  () => addToast({ title: 'Update available', description: 'Version 2.1 is ready', color: 'primary' }),
]

export const toastDemo = defineDemo({
  component: 'ToastProvider',
  description:
    'A short message about something that just happened, like a save. Put one ToastProvider in the app and call addToast anywhere. Several pile up, and the pile opens on hover or focus.',
  hook: 'useToastRegion',
  accessibility: 'F6 moves focus to the toasts and back. Their timers stop while one is hovered or focused.',
  props: {
    placement: enumProp(['top', 'top-start', 'top-end', 'bottom', 'bottom-start', 'bottom-end'], 'bottom-end'),
  },
  examples: [],
  code: (values) =>
    `<ToastProvider${values.placement !== 'bottom-end' ? ` placement="${values.placement}"` : ''} />

// anywhere in the app:
const id = addToast({ title: 'Installing', isLoading: true })
updateToast(id, { title: 'Installed', color: 'success' })
dismissToast(id)

addToast({ title: 'Moved to trash', action: { label: 'Undo', onPress: restore } })

toastPromise(start(), {
  loading: { title: 'Starting' },
  success: { title: 'Running' },
  error: (error) => ({ title: "Couldn't start", description: String(error) }),
})`,
  Preview: ({ values }) => (
    <div className="flex max-w-lg flex-wrap justify-center gap-2">
      <Button variant="faded" onPress={samples[0]}>
        One toast
      </Button>
      <Button variant="faded" onPress={() => samples.forEach((show) => show())}>
        A pile
      </Button>
      <Button
        variant="faded"
        onPress={() =>
          addToast({
            title: 'Moved plugins to trash',
            description: 'Kept for 30 days',
            color: 'primary',
            icon: TrashIcon,
            action: { label: 'Undo', onPress: () => addToast({ title: 'Plugins are back', color: 'success' }) },
          })
        }
      >
        With an action
      </Button>
      <Button variant="faded" onPress={() => void install()}>
        Updating
      </Button>
      <Button variant="faded" onPress={() => save(true)}>
        Promise
      </Button>
      <Button variant="faded" onPress={() => save(false)}>
        Failing promise
      </Button>
      <ToastProvider placement={values.placement} />
    </div>
  ),
})
