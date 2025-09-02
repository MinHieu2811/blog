import { Html, Head, Main, NextScript } from 'next/document'
import { getServerSideTheme } from '@/stores/themeStore'

interface DocumentProps {
  cookies?: string
}

export default function Document({ cookies }: DocumentProps) {
  const theme = getServerSideTheme(cookies)

  return (
    <Html lang="en" className={theme}>
      <Head>
        <meta content="Blog about technology, programming, and other topics" name="description" />
        <meta content="blog, technology, programming, other topics" name="keywords" />
        <meta content="John Doe" name="author" />
        {/* <meta content="width=device-width, initial-scale=1.0" name="viewport" /> */}
        <meta content="index, follow" name="robots" />
        <meta content="index, follow" name="googlebot" />
        <meta content="notranslate" name="google" />
        <meta content="notranslate" name="google" />

        <link href="https://fonts.gstatic.com" rel="preconnect" />

        <link href="/favicon.ico" rel="icon" />
        <link as="image" href="/dog.glb" rel="preload" />
        
        {/* Theme script to prevent flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = '${theme}';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

Document.getInitialProps = async (ctx) => {
  const initialProps = await ctx.defaultGetInitialProps(ctx)
  return {
    ...initialProps,
    cookies: ctx.req?.headers.cookie || '',
  }
}
