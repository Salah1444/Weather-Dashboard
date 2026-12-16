import { useQuery } from '@tanstack/react-query'
import { getMarineForecast } from '../api/marine'
import type { Coordinates } from '../types'

export function useMarine(location: Coordinates | null) {
  return useQuery({
    queryKey: ['marine', location?.latitude, location?.longitude],
    queryFn: ({ signal }) => {
      if (!location) {
        throw new Error('A location is required to load marine conditions.')
      }

      return getMarineForecast(location, signal)
    },
    enabled: location !== null,
  })
}
