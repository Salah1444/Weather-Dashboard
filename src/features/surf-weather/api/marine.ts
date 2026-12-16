import { createCoordinateParams, fetchOpenMeteo } from './client'
import type { Coordinates, MarineForecastResponse } from '../types'

const MARINE_ENDPOINT = 'https://marine-api.open-meteo.com/v1/marine'

const marineVariables = [
  'wave_height',
  'wave_period',
  'wave_direction',
  'swell_wave_height',
  'swell_wave_period',
  'swell_wave_direction',
]

export function getMarineForecast(
  { latitude, longitude }: Coordinates,
  signal?: AbortSignal,
): Promise<MarineForecastResponse> {
  const params = createCoordinateParams(latitude, longitude)
  const variables = marineVariables.join(',')

  params.set('current', variables)
  params.set('hourly', variables)
  params.set('timezone', 'auto')
  params.set('forecast_days', '7')

  return fetchOpenMeteo<MarineForecastResponse>(MARINE_ENDPOINT, params, signal)
}
