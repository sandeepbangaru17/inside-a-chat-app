import { useEffect, useState } from 'react'
import { load, save } from './storage'

export type Theme = 'light' | 'dark'

const KEY = 'iaca.theme'

function systemTheme(): Theme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Follows the OS until the user picks; the choice is then remembered. */
export function useTheme() {
  const [chosen, setChosen] = useState<Theme | null>(() => load<Theme | null>(KEY, null))
  const theme = chosen ?? systemTheme()

  useEffect(() => {
    if (chosen) document.documentElement.dataset.theme = chosen
    else delete document.documentElement.dataset.theme
  }, [chosen])

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setChosen(next)
    save(KEY, next)
  }
  return { theme, toggle }
}
