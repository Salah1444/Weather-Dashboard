import { MapPin, Star, X } from 'lucide-react'
import type { SurfCity } from '../types'

interface FavoriteCitiesProps {
  cities: SurfCity[]
  activeCityId: string
  onSelect: (city: SurfCity) => void
  onRemove: (city: SurfCity) => void
}

export function FavoriteCities({
  cities,
  activeCityId,
  onSelect,
  onRemove,
}: FavoriteCitiesProps) {
  if (cities.length === 0) {
    return (
      <p className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Star className="size-3.5 text-amber-500" aria-hidden="true" />
        Save a spot to keep its surf conditions close.
      </p>
    )
  }

  return (
    <ul className="flex flex-wrap gap-2" aria-label="Favorite cities">
      {cities.map((city) => (
        <li key={city.id}>
          <div
            className={`inline-flex items-center gap-1 rounded-full border p-1 ${
              city.id === activeCityId
                ? 'border-sky-200 bg-sky-50 dark:border-sky-800 dark:bg-sky-950'
                : 'border-slate-200 bg-white/70 dark:border-slate-700 dark:bg-slate-900'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(city)}
              className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-slate-700 hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
              aria-current={city.id === activeCityId ? 'true' : undefined}
            >
              <MapPin className="size-3" aria-hidden="true" />
              {city.name}
            </button>
            <button
              type="button"
              onClick={() => onRemove(city)}
              aria-label={`Remove ${city.name} from favorites`}
              className="grid size-6 place-items-center rounded-full text-slate-400 transition hover:bg-rose-100 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-rose-600 dark:hover:bg-rose-950 dark:hover:text-rose-300"
            >
              <X className="size-3" aria-hidden="true" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}
