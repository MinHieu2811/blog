import { ExternalStore } from '@/hooks/useExternalStore'

export type Theme = 'light' | 'dark'

class ThemeStore extends ExternalStore<Theme> {
  private cookieName = 'theme'
  private systemThemeQuery: MediaQueryList | null = null

  constructor(initialTheme: Theme = 'light') {
    super(initialTheme)
    this.initializeSystemThemeListener()
  }

  private initializeSystemThemeListener() {
    if (typeof window !== 'undefined') {
      this.systemThemeQuery = window.matchMedia('(prefers-color-scheme: dark)')
      this.systemThemeQuery.addEventListener('change', this.handleSystemThemeChange)
    }
  }

  private handleSystemThemeChange = (e: MediaQueryListEvent) => {
    const cookieTheme = this.getThemeFromCookie()

    if (!cookieTheme) {
      const systemTheme = e.matches ? 'dark' : 'light'

      this.setValue(systemTheme)
      this.setThemeCookie(systemTheme)
    }
  }

  private getThemeFromCookie(): Theme | null {
    if (typeof document === 'undefined') return null

    const cookies = document.cookie.split(';')
    const themeCookie = cookies.find((cookie) => cookie.trim().startsWith(`${this.cookieName}=`))

    if (themeCookie) {
      const value = themeCookie.split('=')[1]?.trim()

      if (value === 'light' || value === 'dark') {
        return value
      }
    }

    return null
  }

  private setThemeCookie(theme: Theme): void {
    if (typeof document === 'undefined') return

    // Set cookie with 1 year expiration
    const expirationDate = new Date()

    expirationDate.setFullYear(expirationDate.getFullYear() + 1)

    document.cookie = `${this.cookieName}=${theme}; expires=${expirationDate.toUTCString()}; path=/; SameSite=Lax`
  }

  private getSystemTheme(): Theme {
    if (typeof window === 'undefined') return 'light'

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  initializeTheme(): Theme {
    // Priority: Cookie > System Preference > Default
    const cookieTheme = this.getThemeFromCookie()

    if (cookieTheme) {
      this.setValue(cookieTheme)

      return cookieTheme
    }

    const systemTheme = this.getSystemTheme()

    this.setValue(systemTheme)
    this.setThemeCookie(systemTheme)

    return systemTheme
  }

  setTheme(theme: Theme): void {
    this.setValue(theme)
    this.setThemeCookie(theme)
    this.applyThemeToDOM(theme)
  }

  private applyThemeToDOM(theme: Theme): void {
    if (typeof document === 'undefined') return

    const root = document.documentElement

    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  toggleTheme(): void {
    const currentTheme = this.getValue()
    const newTheme = currentTheme === 'light' ? 'dark' : 'light'

    this.setTheme(newTheme)
  }

  destroy(): void {
    if (this.systemThemeQuery) {
      this.systemThemeQuery.removeEventListener('change', this.handleSystemThemeChange)
    }
  }
}

// Create singleton instance
export const themeStore = new ThemeStore()

// Server-side theme detection utility
export function getServerSideTheme(cookieHeader?: string): Theme {
  if (!cookieHeader) return 'light'

  const cookies = cookieHeader.split(';')
  const themeCookie = cookies.find((cookie) => cookie.trim().startsWith('theme='))

  if (themeCookie) {
    const value = themeCookie.split('=')[1]?.trim()

    if (value === 'light' || value === 'dark') {
      return value
    }
  }

  return 'light'
}
