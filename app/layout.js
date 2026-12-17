import { GoogleAnalytics } from '@next/third-parties/google'
import { Vazirmatn } from 'next/font/google'

import { site } from '@/lib/site'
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
}

const gaId = process.env.NEXT_PUBLIC_GA_ID

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-vazirmatn',
})

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body>{children}</body>
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  )
}
