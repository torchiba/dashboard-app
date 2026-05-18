import { useShortcutsStore } from '../../stores/shortcutsStore'

export default function ShortcutsWidget(): React.JSX.Element {
  const { shortcuts } = useShortcutsStore()

  const handleOpen = (target: string): void => {
    window.electron.ipcRenderer.invoke('open-shortcut', target)
  }

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="text-zinc-500 text-xs uppercase tracking-widest">Shortcuts</div>
      <div className="grid grid-cols-2 gap-2">
        {shortcuts.map((s) => (
          <button
            key={s.id}
            onClick={() => handleOpen(s.target)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors text-left"
          >
            <span className="text-lg">{s.emoji}</span>
            <span className="text-sm text-zinc-200 truncate">{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
