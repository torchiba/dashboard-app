import { google } from 'googleapis'
import { getAuthenticatedClient } from './googleAuth'

export interface CalendarEvent {
  id: string
  title: string
  start: string
  end: string
  isAllDay: boolean
}

export async function getTodayEvents(): Promise<CalendarEvent[]> {
  const auth = await getAuthenticatedClient()
  if (!auth) return []

  const calendar = google.calendar({ version: 'v3', auth })
  const now = new Date()
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)

  const res = await calendar.events.list({
    calendarId: 'primary',
    timeMin: startOfDay.toISOString(),
    timeMax: endOfDay.toISOString(),
    singleEvents: true,
    orderBy: 'startTime',
  })

  return (res.data.items ?? []).map((e) => {
    const isAllDay = Boolean(e.start?.date)
    return {
      id: e.id ?? '',
      title: e.summary ?? '（タイトルなし）',
      start: e.start?.dateTime ?? e.start?.date ?? '',
      end: e.end?.dateTime ?? e.end?.date ?? '',
      isAllDay,
    }
  })
}
