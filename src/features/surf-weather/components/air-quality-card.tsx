import { AlertCircle, RefreshCw, Wind } from 'lucide-react'
import type { AirQualityCurrent } from '../types'

interface AirQualityCardProps {
  current: AirQualityCurrent | undefined
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

function showValue(value: number | null | undefined, unit = ''): string {
  return value == null ? '—' : `${Math.round(value)}${unit}`
}

export function AirQualityCard({
  current,
  isLoading,
  isError,
  onRetry,
}: AirQualityCardProps) {
  return (
    <section
      aria-labelledby="air-quality-title"
      className="rounded-[1.75rem] border border-white/80 bg-white/75 p-5 shadow-sm shadow-slate-900/[0.03] backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
            Breathe easy
          </p>
          <h2 id="air-quality-title" className="mt-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Air quality
          </h2>
        </div>
        <span className="grid size-10 place-items-center rounded-2xl bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
          <Wind className="size-5" aria-hidden="true" />
        </span>
      </div>

      {isLoading ? (
        <div className="mt-6 grid animate-pulse grid-cols-2 gap-3" role="status" aria-label="Loading air quality">
          <div className="col-span-2 h-24 rounded-2xl bg-slate-100 dark:bg-slate-800" />
          <div className="h-16 rounded-2xl bg-slate-100 dark:bg-slate-800" />
          <div className="h-16 rounded-2xl bg-slate-100 dark:bg-slate-800" />
        </div>
      ) : isError ? (
        <div className="mt-6 rounded-2xl border border-rose-100 bg-white p-4 dark:border-rose-900 dark:bg-slate-950" role="alert">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <AlertCircle className="size-4 text-rose-600" aria-hidden="true" />
            Air quality data couldn’t be loaded.
          </div>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-sky-300"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="col-span-2 rounded-2xl bg-sky-50 p-4 dark:bg-sky-950/60">
            <p className="text-xs text-slate-500 dark:text-slate-400">European air quality index</p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              {showValue(current?.european_aqi)}
              <span className="ml-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                EU AQI
              </span>
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">US AQI</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {showValue(current?.us_aqi)}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">PM2.5</p>
            <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {showValue(current?.pm2_5, ' μg/m³')}
            </p>
          </div>
        </div>
      )}
      <p className="mt-3 text-[11px] leading-4 text-slate-400">
        Air quality is a model estimate for this area, not a local monitoring station reading.
      </p>
    </section>
  )
}
