import { useQuery } from '@tanstack/react-query'
import { searchLocations } from '../api/geocoding'

export function useGeocode(query: string) {
  const normalizedQuery = query.trim()

  return useQuery({
    queryKey: ['geocode', normalizedQuery],
    queryFn: ({ signal }) => searchLocations(normalizedQuery, { signal, count: 5 }),
    enabled: normalizedQuery.length >= 2,
  })
}
