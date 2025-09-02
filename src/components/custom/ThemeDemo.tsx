import React from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const ThemeDemo: React.FC = () => {
  const { theme } = useTheme()

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-blog-primary">Theme Demo</CardTitle>
          <CardDescription>
            This component demonstrates how colors adapt to the current theme
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <span>Current theme:</span>
            <Badge variant={theme === 'dark' ? 'default' : 'secondary'}>
              {theme}
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-background border border-border rounded-lg">
              <h3 className="text-foreground font-semibold mb-2">Background Colors</h3>
              <p className="text-muted-foreground">This card uses semantic background colors</p>
            </div>
            
            <div className="p-4 bg-card border border-border rounded-lg">
              <h3 className="text-card-foreground font-semibold mb-2">Card Colors</h3>
              <p className="text-muted-foreground">This card uses semantic card colors</p>
            </div>
          </div>
          
          <div className="p-4 bg-blog-primary/10 border border-blog-primary/20 rounded-lg">
            <h3 className="text-blog-primary font-semibold mb-2">Blog Primary Color</h3>
            <p className="text-blog-muted">This uses the blog-specific primary color</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-status-info/10 text-status-info border-status-info/20">
              Info
            </Badge>
            <Badge className="bg-status-success/10 text-status-success border-status-success/20">
              Success
            </Badge>
            <Badge className="bg-status-warning/10 text-status-warning border-status-warning/20">
              Warning
            </Badge>
            <Badge className="bg-status-error/10 text-status-error border-status-error/20">
              Error
            </Badge>
          </div>
          
          <div className="p-4 bg-blog-code-bg rounded-lg">
            <code className="text-blog-code-text">
              // Code block with theme-aware colors
              const theme = '{theme}';
              console.log('Current theme:', theme);
            </code>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ThemeDemo

