import React, { createContext, useContext, useEffect } from 'react'

import { useExternalStore } from '@/hooks/useExternalStore'
import { themeStore, Theme } from '@/stores/themeStore'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

interface ThemeProviderProps {
  children: React.ReactNode
  initialTheme?: Theme
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children, initialTheme }) => {
  const [theme] = useExternalStore(themeStore)

  useEffect(() => {
    if (initialTheme) {
      themeStore.setTheme(initialTheme)
    } else {
      themeStore.initializeTheme()
    }
  }, [initialTheme])

  useEffect(() => {
    return () => {
      themeStore.destroy()
    }
  }, [])

  const handleSetTheme = (newTheme: Theme) => {
    themeStore.setTheme(newTheme)
  }

  const handleToggleTheme = () => {
    themeStore.toggleTheme()
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: handleSetTheme,
        toggleTheme: handleToggleTheme
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext)

  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}
