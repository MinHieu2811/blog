import React, { PropsWithChildren } from 'react'

import { Toaster } from '../ui/sonner'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { Theme } from '@/stores/themeStore'

import Header from './Header'
import SkyBackground from './SkyBackground'
import Footer from './Footer'

type LayoutProps = {
  classNameWrapper?: string
  initialTheme?: Theme
}

const Layout = (props: PropsWithChildren<LayoutProps>) => {
  return (
    <ThemeProvider initialTheme={props.initialTheme}>
      <div className={`wrapper relative ${props?.classNameWrapper}`}>
        <Header />
        <SkyBackground />

        <div className="container max-w-6xl m-auto">{props?.children}</div>
        <Footer />
        <Toaster richColors />
      </div>
    </ThemeProvider>
  )
}

export default Layout
