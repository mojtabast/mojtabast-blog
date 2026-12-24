import { GoogleTagManager } from '@next/third-parties/google'
import { JetBrains_Mono, Vazirmatn } from 'next/font/google'

import { site } from '@/lib/site'
import { themeInitScript } from '@/lib/theme'
import './globals.css'

export const metadata = {
  metadataBase: new URL(site.siteUrl),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.siteUrl,
  },
  twitter: {
    card: 'summary',
    creator: site.social.twitter,
    title: site.title,
    description: site.description,
  },
  alternates: {
    types: { 'application/rss+xml': '/rss.xml' },
  },
  other: {
    'fediverse:creator': site.social.mastodon,
  },
}

const isProd = process.env.NODE_ENV === 'production'

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-vazirmatn',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  variable: '--font-jetbrains-mono',
})

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${jetbrainsMono.variable}`}
      // The theme script sets data-theme before React hydrates.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
      {isProd && <GoogleTagManager gtmId={site.gtmId} />}
    </html>
  )
}
