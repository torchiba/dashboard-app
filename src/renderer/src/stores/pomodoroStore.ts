import { create } from 'zustand'

const WORK_SECONDS = 25 * 60
const BREAK_SECONDS = 5 * 60
const LONG_BREAK_SECONDS = 15 * 60
const LONG_BREAK_INTERVAL = 4

type Mode = 'work' | 'break' | 'longBreak'

interface PomodoroStore {
  mode: Mode
  secondsLeft: number
  isRunning: boolean
  completedSessions: number
  start: () => void
  pause: () => void
  reset: () => void
  tick: () => void
}

function durationFor(mode: Mode): number {
  if (mode === 'break') return BREAK_SECONDS
  if (mode === 'longBreak') return LONG_BREAK_SECONDS
  return WORK_SECONDS
}

export const usePomodoroStore = create<PomodoroStore>((set, get) => ({
  mode: 'work',
  secondsLeft: WORK_SECONDS,
  isRunning: false,
  completedSessions: 0,

  start: () => set({ isRunning: true }),
  pause: () => set({ isRunning: false }),

  reset: () =>
    set((state) => ({
      isRunning: false,
      secondsLeft: durationFor(state.mode),
    })),

  tick: () => {
    const { secondsLeft, completedSessions } = get()

    if (secondsLeft > 0) {
      set({ secondsLeft: secondsLeft - 1 })
      return
    }

    // タイマー終了 → 次のモードへ
    const nextSessions =
      get().mode === 'work' ? completedSessions + 1 : completedSessions
    const nextMode: Mode =
      get().mode === 'work'
        ? nextSessions % LONG_BREAK_INTERVAL === 0
          ? 'longBreak'
          : 'break'
        : 'work'

    set({
      isRunning: false,
      mode: nextMode,
      secondsLeft: durationFor(nextMode),
      completedSessions: nextSessions,
    })
  },
}))

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export { WORK_SECONDS, BREAK_SECONDS, LONG_BREAK_SECONDS, LONG_BREAK_INTERVAL }
