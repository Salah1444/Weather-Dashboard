import { createCoordinateParams, fetchOpenMeteo } from './client'
import type { AirQualityResponse, Coordinates } from '../types'

const AIR_QUALITY_ENDPOINT = 'https://air-quality-api.open-meteo.com/v1/air-quality'

const airQualityVariables = ['us_aqi', 'european_aqi', 'pm10', 'pm2_5', 'uv_index']

export function getAirQuality(
  { latitude, longitude }: Coordinates,
  signal?: AbortSignal,
): Promise<AirQualityResponse> {
  const params = createCoordinateParams(latitude, longitude)
  const variables = airQualityVariables.join(',')

  params.set('current', variables)
  params.set('hourly', variables)
  params.set('timezone', 'auto')

  return fetchOpenMeteo<AirQualityResponse>(AIR_QUALITY_ENDPOINT, params, signal)
}
