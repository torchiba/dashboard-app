import { useSoundStore, NOISE_LABEL } from '../../stores/soundStore'

export default function SoundWidget(): React.JSX.Element {
  const { isPlaying, noiseType, volume, play, stop, cycleNoise, setVolume } = useSoundStore()

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="text-zinc-500 text-xs uppercase tracking-widest">Sound</div>

      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => cycleNoise(-1)}
          className="text-zinc-500 hover:text-white transition-colors text-lg px-1"
        >
          ‹
        </button>
        <span className="text-sm text-zinc-200 text-center">{NOISE_LABEL[noiseType]}</span>
        <button
          onClick={() => cycleNoise(1)}
          className="text-zinc-500 hover:text-white transition-colors text-lg px-1"
        >
          ›
        </button>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-zinc-600 text-xs">🔈</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="flex-1 accent-indigo-500 h-1"
        />
        <span className="text-zinc-600 text-xs">🔊</span>
      </div>

      <button
        onClick={isPlaying ? stop : play}
        className={`w-full py-1.5 rounded-full text-sm font-medium transition-colors ${
          isPlaying
            ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300'
            : 'bg-indigo-600 hover:bg-indigo-500 text-white'
        }`}
      >
        {isPlaying ? '■ Stop' : '▶ Play'}
      </button>
    </div>
  )
}
