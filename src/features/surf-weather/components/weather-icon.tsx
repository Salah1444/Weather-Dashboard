import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Sun,
} from 'lucide-react'
import type { WeatherIconKind } from '../lib/weather-code'

interface WeatherIconProps {
  kind: WeatherIconKind
  className?: string
  label: string
}

const iconByKind = {
  clear: Sun,
  cloudy: Cloud,
  fog: CloudFog,
  rain: CloudRain,
  snow: CloudSnow,
  storm: CloudLightning,
}

export function WeatherIcon({ kind, className, label }: WeatherIconProps) {
  const Icon = kind === 'rain' ? CloudDrizzle : iconByKind[kind]

  return <Icon className={className} aria-label={label} role="img" />
}
