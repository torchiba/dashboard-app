import { create } from 'zustand'
import { noiseEngine, type NoiseType } from '../lib/noiseEngine'

const NOISE_TYPES: NoiseType[] = ['white', 'brown', 'pink']

export const NOISE_LABEL: Record<NoiseType, string> = {
  white: 'White Noise',
  brown: 'Brown Noise',
  pink: 'Pink Noise',
}

interface SoundStore {
  isPlaying: boolean
  noiseType: NoiseType
  volume: number
  play: () => void
  stop: () => void
  cycleNoise: (direction: 1 | -1) => void
  setVolume: (v: number) => void
}

export const useSoundStore = create<SoundStore>((set, get) => ({
  isPlaying: false,
  noiseType: 'brown',
  volume: 0.5,

  play: () => {
    const { noiseType, volume } = get()
    noiseEngine.play(noiseType, volume)
    set({ isPlaying: true })
  },

  stop: () => {
    noiseEngine.stop()
    set({ isPlaying: false })
  },

  cycleNoise: (direction) => {
    const { noiseType, isPlaying, volume } = get()
    const idx = NOISE_TYPES.indexOf(noiseType)
    const next = NOISE_TYPES[(idx + direction + NOISE_TYPES.length) % NOISE_TYPES.length]
    if (isPlaying) noiseEngine.play(next, volume)
    set({ noiseType: next })
  },

  setVolume: (v) => {
    noiseEngine.setVolume(v)
    set({ volume: v })
  },
}))
