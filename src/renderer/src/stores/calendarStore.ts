import { create } from 'zustand'

export interface CalendarEvent {
  id: string
  title: string
  start: string
  end: string
  isAllDay: boolean
}

type AuthStatus = 'unknown' | 'unauthenticated' | 'authenticated'

interface CalendarStore {
  authStatus: AuthStatus
  events: CalendarEvent[]
  isLoading: boolean
  checkAuth: () => Promise<void>
  startAuth: () => Promise<void>
  fetchEvents: () => Promise<void>
}

export const useCalendarStore = create<CalendarStore>((set, get) => ({
  authStatus: 'unknown',
  events: [],
  isLoading: false,

  checkAuth: async () => {
    const ok = await window.electron.ipcRenderer.invoke('google-auth-status')
    set({ authStatus: ok ? 'authenticated' : 'unauthenticated' })
    if (ok) get().fetchEvents()
  },

  startAuth: async () => {
    set({ isLoading: true })
    try {
      await window.electron.ipcRenderer.invoke('google-auth-start')
      set({ authStatus: 'authenticated', isLoading: false })
      get().fetchEvents()
    } catch (e) {
      console.error('auth error:', e)
      set({ isLoading: false })
    }
  },

  fetchEvents: async () => {
    set({ isLoading: true })
    const events = await window.electron.ipcRenderer.invoke('google-calendar-events')
    set({ events, isLoading: false })
  },
}))
