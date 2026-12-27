import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import { SITE_URL } from '../lib/links'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const montserrat = Montserrat({
  subsets: ['latin'],
  style: 'italic',
  weight: '800',
  variable: '--font-montserrat',
})

const title = 'Rydle: Delivery Management Software for Businesses'
const description =
  'Delivery management software for businesses with their own riders. Assign orders, follow riders live and let customers track every delivery.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { type: 'website', siteName: 'Rydle', url: '/', title, description },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#0fc571' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${montserrat.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
