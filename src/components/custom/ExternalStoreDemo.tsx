import React from 'react'
import { useExternalStore } from '@/hooks/useExternalStore'
import { themeStore } from '@/stores/themeStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const ExternalStoreDemo: React.FC = () => {
  const [theme, setTheme] = useExternalStore(themeStore)

  const handleSetLight = () => {
    setTheme('light')
  }

  const handleSetDark = () => {
    setTheme('dark')
  }

  const handleToggle = () => {
    themeStore.toggleTheme()
  }

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-blog-primary">External Store Demo</CardTitle>
          <CardDescription>
            This component demonstrates the external store theme implementation with cookie persistence
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <span>Current theme:</span>
            <Badge variant={theme === 'dark' ? 'default' : 'secondary'}>
              {theme}
            </Badge>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Button onClick={handleSetLight} variant="outline">
              Set Light
            </Button>
            <Button onClick={handleSetDark} variant="outline">
              Set Dark
            </Button>
            <Button onClick={handleToggle} variant="default">
              Toggle Theme
            </Button>
          </div>
          
          <div className="p-4 bg-background border border-border rounded-lg">
            <h3 className="text-foreground font-semibold mb-2">External Store Benefits</h3>
            <ul className="text-muted-foreground space-y-1">
              <li>• Theme persists in cookies (survives browser restart)</li>
              <li>• No flash of incorrect theme on page load</li>
              <li>• Automatic system theme synchronization</li>
              <li>• SSR-compatible theme detection</li>
              <li>• Efficient state management with minimal re-renders</li>
            </ul>
          </div>
          
          <div className="p-4 bg-blog-primary/10 border border-blog-primary/20 rounded-lg">
            <h3 className="text-blog-primary font-semibold mb-2">Cookie Information</h3>
            <p className="text-blog-muted text-sm">
              Theme preference is stored in cookies with 1-year expiration. 
              Check your browser's developer tools → Application → Cookies to see the 'theme' cookie.
            </p>
          </div>
          
          <div className="p-4 bg-blog-code-bg rounded-lg">
            <code className="text-blog-code-text text-sm">
              {`// Direct store usage
const [theme, setTheme] = useExternalStore(themeStore)

// Theme is automatically synced across all components
// and persisted in cookies`}
            </code>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ExternalStoreDemo

