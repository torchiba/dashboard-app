import Header from './components/layout/Header'
import PomodoroWidget from './components/widgets/PomodoroWidget'
import SoundWidget from './components/widgets/SoundWidget'
import ShortcutsWidget from './components/widgets/ShortcutsWidget'
import CalendarWidget from './components/widgets/CalendarWidget'

function App(): React.JSX.Element {
  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-white">
      <Header />
      <main className="flex-1 grid grid-cols-2 grid-rows-2 gap-4 p-4 min-h-0">
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-4">
          <PomodoroWidget />
        </div>
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-4">
          <CalendarWidget />
        </div>
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-4">
          <SoundWidget />
        </div>
        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-4">
          <ShortcutsWidget />
        </div>
      </main>
    </div>
  )
}

export default App
