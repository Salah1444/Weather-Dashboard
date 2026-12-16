import { AlertCircle, RefreshCw } from 'lucide-react'

interface WeatherLoadStateProps {
  state: 'loading' | 'error'
  onRetry?: () => void
}

export function WeatherLoadState({ state, onRetry }: WeatherLoadStateProps) {
  if (state === 'loading') {
    return (
      <div
        aria-label="Loading current weather"
        role="status"
        className="animate-pulse rounded-[2rem] border border-white/70 bg-white/70 p-8 shadow-sm"
      >
        <div className="h-4 w-32 rounded bg-slate-200" />
        <div className="mt-6 h-10 w-48 rounded bg-slate-200" />
        <div className="mt-3 h-5 w-36 rounded bg-slate-100" />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-24 rounded-2xl bg-slate-100" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div
      role="alert"
      className="flex flex-col items-center rounded-[2rem] border border-rose-100 bg-white p-8 text-center shadow-sm"
    >
      <span className="grid size-12 place-items-center rounded-2xl bg-rose-50 text-rose-600">
        <AlertCircle className="size-6" aria-hidden="true" />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-slate-900">
        Weather data is unavailable
      </h2>
      <p className="mt-1 max-w-sm text-sm text-slate-500">
        We couldn’t reach Open-Meteo right now. Check your connection and try again.
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <RefreshCw className="size-4" aria-hidden="true" />
          Retry
        </button>
      )}
    </div>
  )
}
