import { useState } from 'react'
import type { SurfCity } from '../types'

const STORAGE_KEY = 'coastline-favorite-cities'

interface FavoritesState {
  cities: SurfCity[]
  error: string | null
}

function isSurfCity(value: unknown): value is SurfCity {
  if (typeof value !== 'object' || value === null) return false

  const city = value as Partial<SurfCity>
  return (
    typeof city.id === 'string' &&
    typeof city.name === 'string' &&
    typeof city.country === 'string' &&
    typeof city.latitude === 'number' &&
    typeof city.longitude === 'number'
  )
}

function readFavorites(): FavoritesState {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY)
    if (!storedValue) return { cities: [], error: null }

    const parsed: unknown = JSON.parse(storedValue)
    if (!Array.isArray(parsed) || !parsed.every(isSurfCity)) {
      throw new Error('Saved city data is not a list.')
    }

    return {
      cities: parsed,
      error: null,
    }
  } catch (error) {
    console.error('Unable to read saved surf cities.', error)
    return { cities: [], error: 'Saved cities could not be read from this browser.' }
  }
}

export function useFavorites() {
  const [initialState] = useState(readFavorites)
  const [favorites, setFavorites] = useState(initialState.cities)
  const [storageError, setStorageError] = useState(initialState.error)

  function toggleFavorite(city: SurfCity) {
    const alreadySaved = favorites.some((favorite) => favorite.id === city.id)
    const nextFavorites = alreadySaved
      ? favorites.filter((favorite) => favorite.id !== city.id)
      : [...favorites, city]

    setFavorites(nextFavorites)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextFavorites))
      setStorageError(null)
    } catch (error) {
      console.error('Unable to save favorite surf cities.', error)
      setStorageError('Favorites could not be saved. Check your browser storage settings.')
    }
  }

  function isFavorite(cityId: string): boolean {
    return favorites.some((favorite) => favorite.id === cityId)
  }

  return { favorites, isFavorite, toggleFavorite, storageError }
}
