import { useQuery } from '@tanstack/react-query'
import type { SurfCity } from '../types'

export function useCityImage(
  city: Pick<SurfCity, 'name' | 'country'>,
  enabled = true,
) {
  return useQuery({
    queryKey: ['city-image', city.name, city.country],
    queryFn: async ({ signal }) => {
      const { getCityImage } = await import('../api/city-image')
      return getCityImage({ name: city.name, country: city.country }, signal)
    },
    enabled,
    staleTime: 24 * 60 * 60 * 1000,
    retry: 1,
  })
}
