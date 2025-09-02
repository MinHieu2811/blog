import type { AppContext, AppProps } from 'next/app'

import { AnimatePresence } from 'framer-motion'
import { Analytics } from '@vercel/analytics/next'

import Layout from '@/components/custom/Layout'
import PageTransition from '@/components/custom/PageTransition'
import { fontMono } from '@/lib/font'
import { getServerSideTheme, Theme } from '@/stores/themeStore'
import '@/styles/globals.css'

interface CustomAppProps extends AppProps {
  initialTheme?: Theme
}

export default function App({ Component, pageProps, router, initialTheme }: CustomAppProps) {
  return (
    <>
      <AnimatePresence mode="wait">
        <Layout classNameWrapper={`${fontMono?.variable} ${fontMono?.className}`} initialTheme={initialTheme}>
          <PageTransition key={router.route}>
            <Component {...pageProps} />
          </PageTransition>
        </Layout>
      </AnimatePresence>
      <Analytics />
    </>
  )
}

App.getInitialProps = async (appContext: AppContext) => {
  const { ctx } = appContext
  const cookies = ctx.req?.headers.cookie || ''
  const initialTheme = getServerSideTheme(cookies)

  return {
    initialTheme
  }
}
