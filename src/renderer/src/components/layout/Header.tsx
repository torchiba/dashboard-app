import { useEffect, useState } from 'react'

export default function Header(): React.JSX.Element {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const time = now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })

  return (
    <header className="flex items-center justify-between px-8 py-4 border-b border-zinc-800">
      <div className="text-4xl font-light tracking-widest text-white">{time}</div>
      <div className="text-sm text-zinc-400">{date}</div>
    </header>
  )
}
