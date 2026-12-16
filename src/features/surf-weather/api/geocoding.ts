import { fetchOpenMeteo } from './client'
import type { GeocodingResponse } from '../types'

const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search'

export interface GeocodingOptions {
  signal?: AbortSignal
  count?: number
}

export function searchLocations(
  query: string,
  { signal, count = 5 }: GeocodingOptions = {},
): Promise<GeocodingResponse> {
  const params = new URLSearchParams({
    name: query.trim(),
    count: String(count),
    language: 'en',
    format: 'json',
  })

  return fetchOpenMeteo<GeocodingResponse>(GEOCODING_ENDPOINT, params, signal)
}
