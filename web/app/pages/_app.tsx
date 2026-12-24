import '../styles/globals.css'
import clsx from 'clsx'
import type { AppProps } from 'next/app'
import localFont from 'next/font/local'
import Script from 'next/script'
import { Layout } from '~/components/Layout'

const inter = localFont({ src: '../fonts/Inter.woff2', variable: '--font-inter', weight: '400 700' })
const dmSans = localFont({ src: '../fonts/DMSans.woff2', variable: '--font-dm-sans', weight: '400 700' })

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-G3ZTZL04TQ"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
      >
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-G3ZTZL04TQ');
        `}
      </Script>
      <div className={clsx(inter.variable, dmSans.variable, 'font-sans text-base leading-relaxed text-body antialiased')}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
    </>
  )
}

export default MyApp
