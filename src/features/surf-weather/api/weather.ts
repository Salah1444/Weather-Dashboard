import { createCoordinateParams, fetchOpenMeteo } from './client'
import type { Coordinates, WeatherForecastResponse } from '../types'

const WEATHER_ENDPOINT = 'https://api.open-meteo.com/v1/forecast'

export function getWeatherForecast(
  { latitude, longitude }: Coordinates,
  signal?: AbortSignal,
): Promise<WeatherForecastResponse> {
  const params = createCoordinateParams(latitude, longitude)
  params.set(
    'current',
    [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index',
    ].join(','),
  )
  params.set(
    'hourly',
    [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'precipitation_probability',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'uv_index',
    ].join(','),
  )
  params.set(
    'daily',
    [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'uv_index_max',
      'sunrise',
      'sunset',
      'wind_speed_10m_max',
      'wind_direction_10m_dominant',
    ].join(','),
  )
  params.set('temperature_unit', 'celsius')
  params.set('wind_speed_unit', 'kmh')
  params.set('timezone', 'auto')
  params.set('forecast_days', '7')

  return fetchOpenMeteo<WeatherForecastResponse>(WEATHER_ENDPOINT, params, signal)
}
