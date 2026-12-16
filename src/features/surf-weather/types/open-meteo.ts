export interface Coordinates {
  latitude: number
  longitude: number
}

export interface OpenMeteoLocation extends Coordinates {
  id: number
  name: string
  elevation?: number
  feature_code?: string
  country_code?: string
  admin1?: string
  admin2?: string
  admin3?: string
  admin4?: string
  timezone?: string
  population?: number
  country?: string
  admin1_id?: number
  admin2_id?: number
  admin3_id?: number
  admin4_id?: number
}

export interface GeocodingResponse {
  results?: OpenMeteoLocation[]
  generationtime_ms: number
}

export interface WeatherCurrentUnits {
  time: string
  interval: string
  temperature_2m: string
  relative_humidity_2m: string
  apparent_temperature: string
  is_day: string
  precipitation: string
  weather_code: string
  wind_speed_10m: string
  wind_direction_10m: string
  uv_index: string
}

export interface WeatherCurrent {
  time: string
  interval: number
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  precipitation: number
  weather_code: number
  wind_speed_10m: number
  wind_direction_10m: number
  uv_index: number
}

export interface WeatherHourlyUnits {
  time: string
  temperature_2m: string
  relative_humidity_2m: string
  apparent_temperature: string
  precipitation_probability: string
  weather_code: string
  wind_speed_10m: string
  wind_direction_10m: string
  uv_index: string
}

export interface WeatherHourly {
  time: string[]
  temperature_2m: Array<number | null>
  relative_humidity_2m: Array<number | null>
  apparent_temperature: Array<number | null>
  precipitation_probability: Array<number | null>
  weather_code: Array<number | null>
  wind_speed_10m: Array<number | null>
  wind_direction_10m: Array<number | null>
  uv_index: Array<number | null>
}

export interface WeatherDailyUnits {
  time: string
  weather_code: string
  temperature_2m_max: string
  temperature_2m_min: string
  uv_index_max: string
  sunrise: string
  sunset: string
  wind_speed_10m_max: string
  wind_direction_10m_dominant: string
}

export interface WeatherDaily {
  time: string[]
  weather_code: number[]
  temperature_2m_max: Array<number | null>
  temperature_2m_min: Array<number | null>
  uv_index_max: Array<number | null>
  sunrise: string[]
  sunset: string[]
  wind_speed_10m_max: Array<number | null>
  wind_direction_10m_dominant: Array<number | null>
}

export interface WeatherForecastResponse extends Coordinates {
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: WeatherCurrentUnits
  current: WeatherCurrent
  hourly_units: WeatherHourlyUnits
  hourly: WeatherHourly
  daily_units: WeatherDailyUnits
  daily: WeatherDaily
}

export interface MarineCurrentUnits {
  time: string
  interval: string
  wave_height: string
  wave_period: string
  wave_direction: string
  swell_wave_height: string
  swell_wave_period: string
  swell_wave_direction: string
}

export interface MarineCurrent {
  time: string
  interval: number
  wave_height: number | null
  wave_period: number | null
  wave_direction: number | null
  swell_wave_height: number | null
  swell_wave_period: number | null
  swell_wave_direction: number | null
}

export interface MarineHourlyUnits {
  time: string
  wave_height: string
  wave_period: string
  wave_direction: string
  swell_wave_height: string
  swell_wave_period: string
  swell_wave_direction: string
}

export interface MarineHourly {
  time: string[]
  wave_height: Array<number | null>
  wave_period: Array<number | null>
  wave_direction: Array<number | null>
  swell_wave_height: Array<number | null>
  swell_wave_period: Array<number | null>
  swell_wave_direction: Array<number | null>
}

export interface MarineForecastResponse extends Coordinates {
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: MarineCurrentUnits
  current: MarineCurrent
  hourly_units: MarineHourlyUnits
  hourly: MarineHourly
}

export interface AirQualityCurrentUnits {
  time: string
  interval: string
  us_aqi: string
  european_aqi: string
  pm10: string
  pm2_5: string
  uv_index: string
}

export interface AirQualityCurrent {
  time: string
  interval: number
  us_aqi: number | null
  european_aqi: number | null
  pm10: number | null
  pm2_5: number | null
  uv_index: number | null
}

export interface AirQualityHourlyUnits {
  time: string
  us_aqi: string
  european_aqi: string
  pm10: string
  pm2_5: string
  uv_index: string
}

export interface AirQualityHourly {
  time: string[]
  us_aqi: Array<number | null>
  european_aqi: Array<number | null>
  pm10: Array<number | null>
  pm2_5: Array<number | null>
  uv_index: Array<number | null>
}

export interface AirQualityResponse extends Coordinates {
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: AirQualityCurrentUnits
  current: AirQualityCurrent
  hourly_units: AirQualityHourlyUnits
  hourly: AirQualityHourly
}
