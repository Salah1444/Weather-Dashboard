import React from 'react'
import { useTheme } from '../hooks/use-theme'

function ButtonRoundedMenu({children,onClick=()=>{}}: {children: React.ReactNode; onClick: () => void}) {
     const { theme} = useTheme();
  return (
    <button
                  type="button"
                  onClick={onClick}
                  aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                  aria-pressed={theme === 'dark'}
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white/70 text-slate-600 transition hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  {children}
                </button>
  )
}

export default ButtonRoundedMenu