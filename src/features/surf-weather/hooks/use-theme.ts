import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'coastline-theme'

interface ThemeState {
  theme: Theme
  error: string | null
}

function readTheme(): ThemeState {
  try {
    return {
      theme: localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light',
      error: null,
    }
  } catch (error) {
    console.error('Unable to read the saved color theme.', error)
    return { theme: 'light', error: 'Your saved color theme could not be read.' }
  }
}

export function useTheme() {
  const [initialState] = useState(readTheme)
  const [theme, setTheme] = useState<Theme>(initialState.theme)
  const [storageError, setStorageError] = useState<string | null>(initialState.error)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(nextTheme)

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme)
      setStorageError(null)
    } catch (error) {
      console.error('Unable to save the selected color theme.', error)
      setStorageError('Your color theme could not be saved in this browser.')
    }
  }

  return { theme, toggleTheme, storageError }
}
