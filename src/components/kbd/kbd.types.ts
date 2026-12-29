export interface KbdProps {
  // Keys joined with "-", the way piece-native spells them: "secondary-k", "shift-enter", "up-down".
  // "secondary" is Cmd on macOS and Ctrl elsewhere.
  keys: string
  className?: string
}
