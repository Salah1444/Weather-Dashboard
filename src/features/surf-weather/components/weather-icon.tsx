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
import { motion } from 'framer-motion'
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

  return <motion.div
  animate={{
    y: [0, -10, 0],
    rotate: [0, 5, 0, -5, 0],
  }}
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
>
  <Icon  className={className} aria-label={label} role="img" />
  </motion.div>
}
