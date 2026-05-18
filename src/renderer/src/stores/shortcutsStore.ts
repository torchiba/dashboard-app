import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Shortcut {
  id: string
  label: string
  emoji: string
  target: string // URL or app path (/Applications/xxx.app)
}

interface ShortcutsStore {
  shortcuts: Shortcut[]
  add: (shortcut: Omit<Shortcut, 'id'>) => void
  remove: (id: string) => void
}

const DEFAULT_SHORTCUTS: Shortcut[] = [
  { id: '1', label: 'VS Code', emoji: '💻', target: '/Applications/Visual Studio Code.app' },
  { id: '2', label: 'Chrome', emoji: '🌐', target: '/Applications/Google Chrome.app' },
  { id: '3', label: 'Slack', emoji: '💬', target: '/Applications/Slack.app' },
  { id: '4', label: 'GitHub', emoji: '🐙', target: 'https://github.com' },
]

export const useShortcutsStore = create<ShortcutsStore>()(
  persist(
    (set) => ({
      shortcuts: DEFAULT_SHORTCUTS,
      add: (shortcut) =>
        set((state) => ({
          shortcuts: [...state.shortcuts, { ...shortcut, id: crypto.randomUUID() }],
        })),
      remove: (id) =>
        set((state) => ({
          shortcuts: state.shortcuts.filter((s) => s.id !== id),
        })),
    }),
    { name: 'shortcuts' }
  )
)
