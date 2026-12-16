import { useQuery } from '@tanstack/react-query'
import { getAirQuality } from '../api/air-quality'
import type { Coordinates } from '../types'

export function useAirQuality(location: Coordinates | null) {
  return useQuery({
    queryKey: ['air-quality', location?.latitude, location?.longitude],
    queryFn: ({ signal }) => {
      if (!location) {
        throw new Error('A location is required to load air quality.')
      }

      return getAirQuality(location, signal)
    },
    enabled: location !== null,
  })
}
