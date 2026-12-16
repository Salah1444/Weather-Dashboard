export type SurfRating = 'Poor' | 'Fair' | 'Good' | 'Epic'

export interface SurfScore {
  score: number | null
  rating: SurfRating | 'Unavailable'
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function calculateSurfScore(
  waveHeight: number | null,
  wavePeriod: number | null,
  windSpeed: number | null,
): SurfScore {
  if (waveHeight === null || wavePeriod === null || windSpeed === null) {
    return { score: null, rating: 'Unavailable' }
  }

  const heightQuality = clamp(waveHeight / 2, 0, 1)
  const periodQuality = clamp((wavePeriod - 4) / 11, 0, 1)
  const windQuality = 1 - clamp(windSpeed / 32, 0, 1)
  const score = Math.round(
    (heightQuality * 0.4 + periodQuality * 0.35 + windQuality * 0.25) * 100,
  )

  if (score < 35) return { score, rating: 'Poor' }
  if (score < 60) return { score, rating: 'Fair' }
  if (score < 80) return { score, rating: 'Good' }
  return { score, rating: 'Epic' }
}
