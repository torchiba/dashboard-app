import { describe, it, expect, beforeEach } from 'vitest'
import { usePomodoroStore, formatTime, WORK_SECONDS, BREAK_SECONDS, LONG_BREAK_SECONDS, LONG_BREAK_INTERVAL } from '../pomodoroStore'

beforeEach(() => {
  usePomodoroStore.setState({
    mode: 'work',
    secondsLeft: WORK_SECONDS,
    isRunning: false,
    completedSessions: 0,
  })
})

describe('formatTime', () => {
  it('秒を MM:SS 形式に変換する', () => {
    expect(formatTime(0)).toBe('00:00')
    expect(formatTime(60)).toBe('01:00')
    expect(formatTime(1500)).toBe('25:00')
    expect(formatTime(90)).toBe('01:30')
  })
})

describe('pomodoroStore', () => {
  it('初期状態は 25:00 の work モード', () => {
    const { mode, secondsLeft, isRunning } = usePomodoroStore.getState()
    expect(mode).toBe('work')
    expect(secondsLeft).toBe(WORK_SECONDS)
    expect(isRunning).toBe(false)
  })

  it('start で isRunning が true になる', () => {
    usePomodoroStore.getState().start()
    expect(usePomodoroStore.getState().isRunning).toBe(true)
  })

  it('pause で isRunning が false になる', () => {
    usePomodoroStore.getState().start()
    usePomodoroStore.getState().pause()
    expect(usePomodoroStore.getState().isRunning).toBe(false)
  })

  it('tick で secondsLeft が 1 減る', () => {
    usePomodoroStore.getState().start()
    usePomodoroStore.getState().tick()
    expect(usePomodoroStore.getState().secondsLeft).toBe(WORK_SECONDS - 1)
  })

  it('reset で secondsLeft が元に戻る', () => {
    usePomodoroStore.getState().start()
    usePomodoroStore.getState().tick()
    usePomodoroStore.getState().tick()
    usePomodoroStore.getState().reset()
    expect(usePomodoroStore.getState().secondsLeft).toBe(WORK_SECONDS)
    expect(usePomodoroStore.getState().isRunning).toBe(false)
  })

  it('work 終了後は break モードに切り替わる', () => {
    usePomodoroStore.setState({ secondsLeft: 0, mode: 'work', isRunning: true })
    usePomodoroStore.getState().tick()
    const { mode, secondsLeft } = usePomodoroStore.getState()
    expect(mode).toBe('break')
    expect(secondsLeft).toBe(BREAK_SECONDS)
  })

  it(`work を ${LONG_BREAK_INTERVAL} 回終えると longBreak になる`, () => {
    usePomodoroStore.setState({ secondsLeft: 0, mode: 'work', isRunning: true, completedSessions: LONG_BREAK_INTERVAL - 1 })
    usePomodoroStore.getState().tick()
    expect(usePomodoroStore.getState().mode).toBe('longBreak')
    expect(usePomodoroStore.getState().secondsLeft).toBe(LONG_BREAK_SECONDS)
  })

  it('break 終了後は work モードに戻る', () => {
    usePomodoroStore.setState({ secondsLeft: 0, mode: 'break', isRunning: true })
    usePomodoroStore.getState().tick()
    expect(usePomodoroStore.getState().mode).toBe('work')
    expect(usePomodoroStore.getState().secondsLeft).toBe(WORK_SECONDS)
  })
})
