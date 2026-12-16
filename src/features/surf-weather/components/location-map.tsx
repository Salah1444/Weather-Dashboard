import { useEffect } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import { divIcon } from 'leaflet'
import type { SurfCity } from '../types'

interface LocationMapProps {
  city: SurfCity
}

const locationMarker = divIcon({
  className: 'coastline-map-marker',
  html: '<span aria-hidden="true"></span>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
})

function MapViewport({ city }: LocationMapProps) {
  const map = useMap()

  useEffect(() => {
    map.setView([city.latitude, city.longitude], 11, { animate: true })
    map.invalidateSize()
  }, [city.latitude, city.longitude, map])

  return null
}

export function LocationMap({ city }: LocationMapProps) {
  const center: [number, number] = [city.latitude, city.longitude]

  return (
    <section
      aria-labelledby="local-map-title"
      className="overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/75 shadow-sm shadow-slate-900/[0.03] backdrop-blur dark:border-slate-800 dark:bg-slate-900/80"
    >
      <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
            Find your coastline
          </p>
          <h2 id="local-map-title" className="mt-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Local map
          </h2>
        </div>
        <p className="text-right text-xs text-slate-500 dark:text-slate-400">
          {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
        </p>
      </div>
      <div className="h-[300px] w-full sm:h-[360px]">
        <MapContainer
          center={center}
          zoom={11}
          scrollWheelZoom={false}
          className="h-full w-full"
          aria-label={`Map centered on ${city.name}, ${city.country}`}
        >
          <MapViewport city={city} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={center} icon={locationMarker}>
            <Popup>
              <span className="font-semibold">{city.name}</span>
              <br />
              {city.country}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </section>
  )
}
