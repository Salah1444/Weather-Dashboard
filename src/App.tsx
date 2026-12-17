import { lazy, Suspense, useState } from 'react'
import { Moon, Star, Sun, Waves } from 'lucide-react'
import { Analytics } from '@vercel/analytics/react'
import { AirQualityCard } from './features/surf-weather/components/air-quality-card'
import { CitySearch } from './features/surf-weather/components/city-search'
import { CurrentConditions } from './features/surf-weather/components/current-conditions'
import { FavoriteCities } from './features/surf-weather/components/favorite-cities'
import { ForecastList } from './features/surf-weather/components/forecast-list'
import { SurfConditions } from './features/surf-weather/components/surf-conditions'
import { WeatherLoadState } from './features/surf-weather/components/weather-load-state'
import { useAirQuality } from './features/surf-weather/hooks/use-air-quality'
import { useFavorites } from './features/surf-weather/hooks/use-favorites'
import { useMarine } from './features/surf-weather/hooks/use-marine'
import { useTheme } from './features/surf-weather/hooks/use-theme'
import { useWeather } from './features/surf-weather/hooks/use-weather'
import type { SurfCity } from './features/surf-weather/types'

const HourlyForecastChart = lazy(() =>
  import('./features/surf-weather/components/hourly-forecast-chart').then((module) => ({
    default: module.HourlyForecastChart,
  })),
)
const LocationMap = lazy(() =>
  import('./features/surf-weather/components/location-map').then((module) => ({
    default: module.LocationMap,
  })),
)

const defaultCity: SurfCity = {
  id: 'agadir-morocco',
  name: 'Agadir',
  country: 'Morocco',
  admin1: 'Souss-Massa',
  latitude: 30.4278,
  longitude: -9.5981,
  timezone: 'Africa/Casablanca',
}

function App() {
  
  const [selectedCity, setSelectedCity] = useState(defaultCity)
  const weatherQuery = useWeather(selectedCity)
  const marineQuery = useMarine(selectedCity)
  const airQualityQuery = useAirQuality(selectedCity)
  const { favorites, isFavorite, toggleFavorite, storageError: favoritesError } = useFavorites()
  const { theme, toggleTheme, storageError: themeError } = useTheme()
  return (
    <main className="dashboard-background min-h-screen  text-slate-900 transition-colors dark:text-slate-100 ">
      <div className="mx-auto max-w-full">
        <header className="fixed top-0 right-0 left-0 z-999 bg-transparent py-6 px-2 border-b border-b-white not-last:  sm:mb-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <a
              href="/surf-weather"
              className="flex w-fit items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
              aria-label="Agadir Surf and Weather home"
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-sky-900 text-white shadow-lg shadow-sky-900/15">
                <Waves className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  COASTLINE
                </span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Surf & weather
                </span>
              </span>
            </a>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <CitySearch onSelect={setSelectedCity} />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleFavorite(selectedCity)}
                  aria-label={
                    isFavorite(selectedCity.id)
                      ? `Remove ${selectedCity.name} from favorites`
                      : `Add ${selectedCity.name} to favorites`
                  }
                  aria-pressed={isFavorite(selectedCity.id)}
                  className={`grid size-11 shrink-0 place-items-center rounded-full border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isFavorite(selectedCity.id)
                      ? 'border-amber-200 bg-amber-50 text-amber-600 dark:border-amber-900 dark:bg-amber-950'
                      : 'border-slate-200 bg-white/70 text-slate-500 hover:text-amber-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                  }`}
                >
                  <Star
                    className="size-4"
                    fill={isFavorite(selectedCity.id) ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                  aria-pressed={theme === 'dark'}
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white/70 text-slate-600 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {theme === 'light' ? (
                    <Moon className="size-4 " aria-hidden="true" />
                  ) : (
                    <Sun className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
          
        </header>

        <div className="space-y-8">
          {(favoritesError || themeError) && (
            <p
              role="status"
              className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100"
            >
              {favoritesError ?? themeError}
            </p>
          )}
          
          {weatherQuery.isPending && <WeatherLoadState state="loading" />}
          {weatherQuery.isError && !weatherQuery.data && (
            <WeatherLoadState
              state="error"
              onRetry={() => void weatherQuery.refetch()}
            />
          )}
          
          {weatherQuery.isError && weatherQuery.data && (
            <p
              role="status"
              className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-100"
            >
              Showing the last available weather data. The latest refresh failed.
              <button
                type="button"
                onClick={() => void weatherQuery.refetch()}
                className="ml-2 font-semibold underline underline-offset-2"
              >
                Try again
              </button>
            </p>
          )}
          
          {weatherQuery.data && (
            <>
              <CurrentConditions
                city={selectedCity}
                current={weatherQuery.data.current}
                timezone={weatherQuery.data.timezone}
              />
              <div className="flex flex-col gap-3 border-t border-b border-slate-200/70 py-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
            <FavoriteCities
              cities={favorites}
              activeCityId={selectedCity.id}
              onSelect={setSelectedCity}
              onRemove={toggleFavorite}
            />
            <p className="text-xs text-slate-400">
              {selectedCity.latitude.toFixed(3)}°, {selectedCity.longitude.toFixed(3)}°
            </p>
          </div>
              <ForecastList daily={weatherQuery.data.daily} />
              <div className="grid gap-5 lg:grid-cols-[1.35fr_0.85fr]">
                <Suspense
                  fallback={
                    <div className="h-80 animate-pulse rounded-[1.75rem] bg-white/70 dark:bg-slate-900/80" role="status" aria-label="Loading hourly chart" />
                  }
                >
                  <HourlyForecastChart
                    hourly={weatherQuery.data.hourly}
                    currentTime={weatherQuery.data.current.time}
                  />
                </Suspense>
                <SurfConditions
                  marine={marineQuery.data?.current}
                  windSpeed={weatherQuery.data.current.wind_speed_10m}
                  isLoading={marineQuery.isPending}
                  isError={marineQuery.isError}
                  onRetry={() => void marineQuery.refetch()}
                />
              </div>
              <div className="grid gap-5 lg:grid-cols-[1.35fr_0.85fr]">
                <Suspense
                  fallback={
                    <div className="h-[390px] animate-pulse rounded-[1.75rem] bg-white/70 dark:bg-slate-900/80" role="status" aria-label="Loading map" />
                  }
                >
                  <LocationMap city={selectedCity} />
                </Suspense>
                <AirQualityCard
                  current={airQualityQuery.data?.current}
                  isLoading={airQualityQuery.isPending}
                  isError={airQualityQuery.isError}
                  onRetry={() => void airQualityQuery.refetch()}
                />
              </div>
            </>
          )}
          
        </div>
      </div>
      <Analytics />
    </main>
  )
}

export default App
