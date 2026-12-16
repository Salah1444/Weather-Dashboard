import { useState } from 'react'
import { MapPin, Search } from 'lucide-react'
import { Button } from '../../../components/ui/button'
import { useDebouncedValue } from '../hooks/use-debounced-value'
import { useGeocode } from '../hooks/use-geocode'
import type { OpenMeteoLocation, SurfCity } from '../types'

interface CitySearchProps {
  onSelect: (city: SurfCity) => void
}

function toSurfCity(location: OpenMeteoLocation): SurfCity {
  return {
    id: String(location.id),
    name: location.name,
    country: location.country ?? location.country_code ?? 'Unknown region',
    latitude: location.latitude,
    longitude: location.longitude,
    admin1: location.admin1,
    timezone: location.timezone,
  }
}

export function CitySearch({ onSelect }: CitySearchProps) {
  const [input, setInput] = useState('')
  const [dismissedQuery, setDismissedQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const debouncedInput = useDebouncedValue(input, 350)
  const geocodeQuery = useGeocode(debouncedInput)
  const results = geocodeQuery.data?.results ?? []
  const activeLocation = activeIndex === null ? undefined : results[activeIndex]
  const isOpen =
    debouncedInput.trim().length >= 2 && dismissedQuery !== debouncedInput

  function chooseCity(location: OpenMeteoLocation) {
    onSelect(toSurfCity(location))
    setInput('')
    setDismissedQuery('')
    setActiveIndex(null)
  }

  return (
    <div className="relative w-full max-w-sm">
      <label className="sr-only" htmlFor="city-search">
        Search for a city
      </label>
      <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/75 px-4 py-3  backdrop-blur-md transition   dark:border-slate-700 dark:bg-slate-900">
        <Search className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
        <input
          id="city-search"
          type="search"
          role="combobox"
          value={input}
          onChange={(event) => {
            setInput(event.target.value)
            setDismissedQuery('')
            setActiveIndex(null)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setDismissedQuery(debouncedInput)
              setActiveIndex(null)
            } else if (event.key === 'ArrowDown' && results.length > 0) {
              event.preventDefault()
              setActiveIndex((index) =>
                index === null ? 0 : Math.min(index + 1, results.length - 1),
              )
            } else if (event.key === 'ArrowUp' && results.length > 0) {
              event.preventDefault()
              setActiveIndex((index) =>
                index === null ? results.length - 1 : Math.max(index - 1, 0),
              )
            } else if (event.key === 'Enter' && activeLocation) {
              event.preventDefault()
              chooseCity(activeLocation)
            }
          }}
          placeholder="Search any city..."
          autoComplete="off"
          aria-autocomplete="list"
          aria-controls="city-search-results"
          aria-expanded={isOpen}
          aria-activedescendant={
            activeIndex === null ? undefined : `city-option-${activeIndex}`
          }
          className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
        />
      </div>

      {isOpen && debouncedInput.trim().length >= 2 && (
        <div
          id="city-search-results"
          role="listbox"
          aria-label="City search results"
          className="absolute inset-x-0 top-[calc(100%+0.6rem)] z-30 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900"
        >
          {geocodeQuery.isFetching && (
            <p className="px-3 py-3 text-sm text-slate-500 dark:text-slate-400" role="status">
              Looking up places…
            </p>
          )}
          {geocodeQuery.isError && (
            <div className="flex items-center justify-between gap-3 px-3 py-3 text-sm text-rose-700 dark:text-rose-300">
              <span>Couldn’t load city results.</span>
              <Button
                type="button"
                variant="link"
                size="small"
                onClick={() => void geocodeQuery.refetch()}
              >
                Retry
              </Button>
            </div>
          )}
          {!geocodeQuery.isFetching && !geocodeQuery.isError && results.length === 0 && (
            <p className="px-3 py-3 text-sm text-slate-500 dark:text-slate-400">No matching cities found.</p>
          )}
          {results.map((location, index) => (
            <button
              key={location.id}
              id={`city-option-${index}`}
              type="button"
              role="option"
              aria-selected={activeIndex === index}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => chooseCity(location)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-sky-50 focus-visible:bg-sky-50 focus-visible:outline-none dark:hover:bg-slate-800 dark:focus-visible:bg-slate-800 ${
                activeIndex === index ? 'bg-sky-50 dark:bg-slate-800' : ''
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-700">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {location.name}
                </span>
                <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                  {[location.admin1, location.country].filter(Boolean).join(', ')}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
