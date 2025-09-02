import type { Config } from 'tailwindcss'

import * as Tailwinds from 'tailwindcss-animate'

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        // Base colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        // Card colors
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },

        // Popover colors
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },

        // Primary brand colors
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },

        // Secondary colors
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },

        // Muted colors
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },

        // Accent colors
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },

        // Destructive colors
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },

        // Border and input colors
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',

        // Blog-specific colors
        blog: {
          primary: 'hsl(var(--blog-primary))',
          secondary: 'hsl(var(--blog-secondary))',
          accent: 'hsl(var(--blog-accent))',
          text: 'hsl(var(--blog-text))',
          muted: 'hsl(var(--blog-muted))',
          border: 'hsl(var(--blog-border))',
          background: 'hsl(var(--blog-background))',
          code: {
            background: 'hsl(var(--blog-code-bg))',
            text: 'hsl(var(--blog-code-text))'
          }
        },

        // Status colors
        status: {
          info: 'hsl(var(--status-info))',
          success: 'hsl(var(--status-success))',
          warning: 'hsl(var(--status-warning))',
          error: 'hsl(var(--status-error))'
        },

        // Sky/background colors
        sky: {
          primary: 'hsl(var(--sky-primary))',
          secondary: 'hsl(var(--sky-secondary))',
          accent: 'hsl(var(--sky-accent))'
        },

        // Chart colors
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      container: {
        screens: {
          xl: '1440px',
          lg: '1024px',
          md: '768px',
          sm: '475px'
        }
      }
    }
  },
  plugins: [Tailwinds]
} satisfies Config
