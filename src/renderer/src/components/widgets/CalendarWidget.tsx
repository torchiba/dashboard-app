import { useEffect } from 'react'
import { useCalendarStore } from '../../stores/calendarStore'

function formatTime(iso: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
}

export default function CalendarWidget(): React.JSX.Element {
  const { authStatus, events, isLoading, checkAuth, startAuth } = useCalendarStore()

  useEffect(() => {
    checkAuth()
  }, [])

  return (
    <div className="flex flex-col h-full gap-3">
      <div className="text-zinc-500 text-xs uppercase tracking-widest">Today</div>

      {authStatus === 'unauthenticated' && (
        <div className="flex flex-col items-center justify-center h-full gap-3">
          <p className="text-zinc-400 text-sm text-center">Googleカレンダーと連携する</p>
          <button
            onClick={startAuth}
            disabled={isLoading}
            className="px-4 py-1.5 rounded-full text-sm bg-indigo-600 hover:bg-indigo-500 text-white transition-colors disabled:opacity-50"
          >
            {isLoading ? '認証中...' : 'Googleでログイン'}
          </button>
        </div>
      )}

      {authStatus === 'authenticated' && isLoading && (
        <div className="flex items-center justify-center h-full">
          <span className="text-zinc-500 text-sm">読み込み中...</span>
        </div>
      )}

      {authStatus === 'authenticated' && !isLoading && events.length === 0 && (
        <div className="flex items-center justify-center h-full">
          <span className="text-zinc-500 text-sm">今日の予定はありません</span>
        </div>
      )}

      {authStatus === 'authenticated' && !isLoading && events.length > 0 && (
        <ul className="flex flex-col gap-2 overflow-y-auto">
          {events.map((e) => (
            <li key={e.id} className="flex items-start gap-2">
              <span className="text-zinc-500 text-xs mt-0.5 w-10 shrink-0">
                {e.isAllDay ? '終日' : formatTime(e.start)}
              </span>
              <span className="text-zinc-200 text-sm leading-tight">{e.title}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
