import { format, parseISO } from 'date-fns'
import type { WeatherDaily } from '../types'
import { getWeatherDescription } from '../lib/weather-code'
import { WeatherIcon } from './weather-icon'

interface ForecastListProps {
  daily: WeatherDaily
}

export function ForecastList({ daily }: ForecastListProps) {
  return (
    <section aria-labelledby="seven-day-title">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
            Plan your week
          </p>
          <h2 id="seven-day-title" className="mt-1 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            7-day forecast
          </h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">Daily outlook</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {daily.time.map((day, index) => {
          const conditions = getWeatherDescription(daily.weather_code[index])
          const max = daily.temperature_2m_max[index]
          const min = daily.temperature_2m_min[index]
          const label = index === 0 ? 'Today' : format(parseISO(day), 'EEE')

          return (
            <article
              key={day}
              className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm shadow-slate-900/[0.03] backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80"
            >
              <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">{label}</h3>
              <p className="mt-0.5 text-xs text-slate-400">{format(parseISO(day), 'MMM d')}</p>
              <WeatherIcon
                kind={conditions.icon}
                label={conditions.label}
                className="my-4 size-8 text-sky-600"
              />
              <p className="min-h-8 text-xs leading-4 text-slate-500 dark:text-slate-400">{conditions.label}</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {max === null ? '—' : `${Math.round(max)}°`}
                </span>
                <span className="text-sm text-slate-400">
                  {min === null ? '—' : `${Math.round(min)}°`}
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
