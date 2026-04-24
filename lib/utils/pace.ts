export function formatPace(paceMinKm: number): string {
  const minutes = Math.floor(paceMinKm)
  const seconds = Math.round((paceMinKm - minutes) * 60)
  return `${minutes}:${seconds.toString().padStart(2, '0')} /km`
}

export function paceToSpeed(paceMinKm: number): number {
  return 60 / paceMinKm
}

export function speedToPace(speedKmh: number): number {
  return 60 / speedKmh
}

export function estimatePaceFromLevel(level: 'beginner' | 'intermediate' | 'advanced', type: string): number {
  const basePaces = {
    beginner: { easy: 7.0, tempo: 6.0, interval: 5.5, long_run: 7.5 },
    intermediate: { easy: 5.5, tempo: 4.8, interval: 4.3, long_run: 6.0 },
    advanced: { easy: 4.5, tempo: 4.0, interval: 3.5, long_run: 5.0 },
  }
  return basePaces[level][type as keyof (typeof basePaces)['beginner']] ?? basePaces[level].easy
}
