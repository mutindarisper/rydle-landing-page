import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const montserrat = Montserrat({
  subsets: ['latin'],
  style: 'italic',
  weight: '800',
  variable: '--font-montserrat',
})

const title = 'Rydle: From order to doorstep'
const description =
  'Rydle puts your orders, your riders and your customers on the same delivery, so nobody has to call and ask where it is.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: 'website', title, description },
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
