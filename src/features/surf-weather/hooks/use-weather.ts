import { useQuery } from '@tanstack/react-query'
import { getWeatherForecast } from '../api/weather'
import type { Coordinates } from '../types'

export function useWeather(location: Coordinates | null) {
  return useQuery({
    queryKey: ['weather', location?.latitude, location?.longitude],
    queryFn: ({ signal }) => {
      if (!location) {
        throw new Error('A location is required to load weather.')
      }

      return getWeatherForecast(location, signal)
    },
    enabled: location !== null,
  })
}
