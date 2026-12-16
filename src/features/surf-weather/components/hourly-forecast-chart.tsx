import { format, parseISO } from 'date-fns'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { WeatherHourly } from '../types'

interface HourlyForecastChartProps {
  hourly: WeatherHourly
  currentTime: string
}

interface HourlyChartPoint {
  time: string
  temperature: number | null
  wind: number | null
}

function toChartPoints(hourly: WeatherHourly, currentTime: string): HourlyChartPoint[] {
  const currentHour = currentTime.slice(0, 13)
  const firstIndex = hourly.time.findIndex((time) => time >= currentHour)
  const startIndex = firstIndex < 0 ? 0 : firstIndex

  return hourly.time.slice(startIndex, startIndex + 24).map((time, index) => ({
    time,
    temperature: hourly.temperature_2m[startIndex + index],
    wind: hourly.wind_speed_10m[startIndex + index],
  }))
}

export function HourlyForecastChart({ hourly, currentTime }: HourlyForecastChartProps) {
  const points = toChartPoints(hourly, currentTime)

  return (
    <section
      aria-labelledby="hourly-forecast-title"
      className="rounded-[1.75rem] border border-white/80 bg-white/75 p-5 shadow-sm shadow-slate-900/[0.03] backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
            Next 24 hours
          </p>
          <h2 id="hourly-forecast-title" className="mt-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Temperature & wind
          </h2>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400" aria-label="Chart legend">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-sky-600" aria-hidden="true" />
            °C
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-teal-500" aria-hidden="true" />
            km/h
          </span>
        </div>
      </div>
      <div className="h-64 w-full" aria-label="Hourly temperature and wind forecast chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 8, right: 2, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="#e8eef2" strokeDasharray="3 5" vertical={false} />
            <XAxis
              dataKey="time"
              tickFormatter={(value: string) => format(parseISO(value), 'ha')}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              minTickGap={24}
            />
            <YAxis
              yAxisId="temperature"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={34}
              unit="°"
            />
            <YAxis
              yAxisId="wind"
              orientation="right"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={38}
              unit=""
            />
            <Tooltip
              labelFormatter={(value) => format(parseISO(String(value)), 'EEE, h a')}
              formatter={(value, name) => [
                `${value ?? '—'} ${name === 'temperature' ? '°C' : 'km/h'}`,
                name === 'temperature' ? 'Temperature' : 'Wind',
              ]}
              contentStyle={{
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                boxShadow: '0 12px 30px rgba(15, 23, 42, .08)',
              }}
            />
            <Line
              yAxisId="temperature"
              type="monotone"
              dataKey="temperature"
              name="temperature"
              stroke="#0284c7"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
              connectNulls
            />
            <Line
              yAxisId="wind"
              type="monotone"
              dataKey="wind"
              name="wind"
              stroke="#14b8a6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
              connectNulls
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
