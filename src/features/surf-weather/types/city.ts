import type { Coordinates } from './open-meteo'

export interface SurfCity extends Coordinates {
  id: string
  name: string
  country: string
  admin1?: string
  timezone?: string
}
