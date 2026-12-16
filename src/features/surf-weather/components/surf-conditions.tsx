import { Compass, RefreshCw, Waves } from 'lucide-react'
import { motion } from 'framer-motion'
import { calculateSurfScore } from '../lib/surf-score'
import type { MarineCurrent } from '../types'

interface SurfConditionsProps {
  marine: MarineCurrent | undefined
  windSpeed: number | undefined
  isLoading: boolean
  isError: boolean
  onRetry: () => void
}

function valueOrDash(value: number | null | undefined, digits = 1): string {
  return value == null ? '—' : value.toFixed(digits)
}

function ratingColor(rating: string): string {
  if (rating === 'Epic') return 'bg-emerald-100 text-emerald-800'
  if (rating === 'Good') return 'bg-teal-100 text-teal-800'
  if (rating === 'Fair') return 'bg-amber-100 text-amber-800'
  if (rating === 'Poor') return 'bg-rose-100 text-rose-800'
  return 'bg-slate-100 text-slate-600'
}

export function SurfConditions({
  marine,
  windSpeed,
  isLoading,
  isError,
  onRetry,
}: SurfConditionsProps) {
  const score = calculateSurfScore(
    marine?.wave_height ?? null,
    marine?.wave_period ?? null,
    windSpeed ?? null,
  )

  return (
    <section
      aria-labelledby="surf-conditions-title"
      className="overflow-hidden rounded-[1.75rem] border border-sky-100 bg-gradient-to-br from-white to-sky-50/80 p-5 shadow-sm shadow-slate-900/[0.03] dark:border-slate-800 dark:from-slate-900 dark:to-slate-900 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
            Read the ocean
          </p>
          <h2 id="surf-conditions-title" className="mt-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Surf conditions
          </h2>
        </div>
        <span className="grid size-10 place-items-center rounded-2xl bg-sky-100 text-sky-700">
          <Waves className="size-5" aria-hidden="true" />
        </span>
      </div>

      {isLoading ? (
        <div className="mt-6 grid animate-pulse grid-cols-2 gap-3" role="status" aria-label="Loading surf conditions">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-20 rounded-2xl bg-slate-100" />
          ))}
        </div>
      ) : isError ? (
        <div className="mt-6 rounded-2xl border border-rose-100 bg-white p-4" role="alert">
          <p className="text-sm text-slate-600">Marine forecast couldn’t be loaded.</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            Retry
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/90 p-4 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Wave height</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {valueOrDash(marine?.wave_height)}
                <span className="ml-1 text-xs font-medium text-slate-400">m</span>
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 p-4 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Wave period</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {valueOrDash(marine?.wave_period, 0)}
                <span className="ml-1 text-xs font-medium text-slate-400">s</span>
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 p-4 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Wave direction</p>
              <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {marine?.wave_direction == null ? (
                  '—'
                ) : (
                  <>
                    <Compass
                      className="size-5 text-sky-600"
                      style={{ transform: `rotate(${marine.wave_direction}deg)` }}
                      aria-label={`Wave direction ${Math.round(marine.wave_direction)} degrees`}
                    />
                    {Math.round(marine.wave_direction)}°
                  </>
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/90 p-4 dark:bg-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Swell height</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {valueOrDash(marine?.swell_wave_height)}
                <span className="ml-1 text-xs font-medium text-slate-400">m</span>
              </p>
            </div>
          </div>

          <motion.div
            key={score.rating}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-slate-900 px-4 py-3.5 text-white"
          >
            <div>
              <p className="text-xs text-slate-300">Surf score</p>
              <p className="mt-0.5 text-lg font-semibold">{score.rating}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${ratingColor(score.rating)}`}>
              {score.score === null ? '—' : `${score.score}/100`}
            </span>
          </motion.div>
        </>
      )}
      <p className="mt-3 text-[11px] leading-4 text-slate-400">
        Score estimates wave size, period and local wind; conditions can vary by break.
      </p>
    </section>
  )
}
