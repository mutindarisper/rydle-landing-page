import type { Metadata, Viewport } from 'next'
import { Archivo, Geist } from 'next/font/google'
import { SITE_URL } from '../lib/links'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const archivo = Archivo({
  subsets: ['latin'],
  style: 'italic',
  axes: ['wdth'],
  variable: '--font-archivo',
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
      className={`${geist.variable} ${archivo.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
