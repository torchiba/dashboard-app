import { useEffect } from 'react'
import { usePomodoroStore, formatTime } from '../../stores/pomodoroStore'

const MODE_LABEL = {
  work: 'FOCUS',
  break: 'BREAK',
  longBreak: 'LONG BREAK',
}

const MODE_COLOR = {
  work: 'text-indigo-400',
  break: 'text-emerald-400',
  longBreak: 'text-sky-400',
}

export default function PomodoroWidget(): React.JSX.Element {
  const { mode, secondsLeft, isRunning, completedSessions, start, pause, reset, tick } =
    usePomodoroStore()

  useEffect(() => {
    if (!isRunning) return
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [isRunning, tick])

  const dots = Array.from({ length: 4 }, (_, i) => i < (completedSessions % 4))

  return (
    <div className="flex flex-col items-center justify-between h-full py-2">
      <div className={`text-xs font-semibold tracking-widest ${MODE_COLOR[mode]}`}>
        {MODE_LABEL[mode]}
      </div>

      <div className="text-6xl font-light tracking-widest text-white">
        {formatTime(secondsLeft)}
      </div>

      <div className="flex gap-2">
        {dots.map((filled, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${filled ? 'bg-indigo-400' : 'bg-zinc-700'}`}
          />
        ))}
      </div>

      <div className="flex gap-3">
        <button
          onClick={isRunning ? pause : start}
          className="px-5 py-1.5 rounded-full text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={reset}
          className="px-5 py-1.5 rounded-full text-sm font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
