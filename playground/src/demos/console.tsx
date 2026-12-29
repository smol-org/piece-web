import { useEffect, useState } from 'react'
import { Button } from '@/components/button'
import { Console } from '@/components/console'
import { boolProp, defineDemo, textProp } from '../lib/demo'

const maxLines = 500
const sample = [
  '[12:00:01] [Server thread/INFO]: Starting minecraft server version 26.3',
  '[12:00:01] [Server thread/INFO]: Loading properties',
  '\x1b[33m[12:00:02] [Server thread/WARN]: Legacy config found, migrating\x1b[0m',
  '[12:00:03] [Server thread/INFO]: Preparing level "world"',
  '\x1b[31m[12:00:04] [Server thread/ERROR]: Could not load plugin \x1b[1mBrokenPlugin\x1b[0m',
  '\x1b[32m[12:00:05] [Server thread/INFO]: Done (4.021s)! For help, type "help"\x1b[0m',
  '\x1b[38;2;255;128;0mTruecolor orange\x1b[0m and \x1b[2mdim text\x1b[0m',
]

export const consoleDemo = defineDemo({
  component: 'Console',
  description: 'Live output from a process, with ANSI colors and an optional command field.',
  accessibility: "The log can be focused and scrolled with the keyboard. New lines aren't read out, there can be hundreds a second.",
  props: {
    streaming: boolProp(false, { demoOnly: true, label: 'Stream lines' }),
    isSearchable: boolProp(false, { initial: true }),
    onCommand: boolProp(false, { initial: true, type: '(command: string) => void', code: (on) => (on ? 'onCommand={(command) => send(command)}' : null) }),
    isInputDisabled: boolProp(),
    commandPrefix: textProp('', { initial: '/' }),
  },
  examples: [],
  code: (values) =>
    `<Console\n  aria-label="Server console"\n  lines={lines}\n  firstLineNumber={dropped}${values.isSearchable ? '\n  isSearchable' : ''}${values.onCommand ? '\n  onCommand={(command) => send(command)}' : ''}${values.commandPrefix ? `\n  commandPrefix="${values.commandPrefix}"` : ''}${values.isInputDisabled ? '\n  isInputDisabled' : ''}\n/>`,
  Preview: function ConsolePreview({ values }) {
    const [log, setLog] = useState({ lines: sample, dropped: 0 })
    const append = (line: string) =>
      setLog((previous) => {
        const lines = [...previous.lines, line]
        const overflow = Math.max(0, lines.length - maxLines)
        return { lines: lines.slice(overflow), dropped: previous.dropped + overflow }
      })
    useEffect(() => {
      if (!values.streaming) return
      let tick = 0
      const id = setInterval(() => {
        tick++
        append(`[tick ${tick}] [Server thread/INFO]: Autosave ${tick}`)
      }, 150)
      return () => clearInterval(id)
    }, [values.streaming])
    return (
      <div className="flex w-full flex-col items-start gap-3">
        <Console
          aria-label="Server console"
          lines={log.lines}
          firstLineNumber={log.dropped}
          isSearchable={values.isSearchable}
          onCommand={values.onCommand ? (command) => append(`\x1b[2m> ${command}\x1b[0m`) : undefined}
          commandPrefix={values.commandPrefix || undefined}
          isInputDisabled={values.isInputDisabled}
          emptyContent="Nothing here yet"
          className="h-96 w-full"
        />
        <Button size="sm" variant="light" onPress={() => setLog((previous) => ({ lines: [], dropped: previous.dropped + previous.lines.length }))}>
          Clear lines
        </Button>
      </div>
    )
  },
})
