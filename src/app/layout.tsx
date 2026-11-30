import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const creatoDisplay = localFont({
  src: [
    { path: '../fonts/CreatoDisplay-Regular.otf', weight: '400', style: 'normal' },
    { path: '../fonts/CreatoDisplay-Medium.otf', weight: '500', style: 'normal' },
    { path: '../fonts/CreatoDisplay-Bold.otf', weight: '700', style: 'normal' },
  ],
  variable: '--font-creato',
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'John Walbolt',
  description:
    'My founder-led mobile apps have passed 1 million downloads on the App Store, and I continue to work on my own digital project while helping clients with theirs. I specialize in using user research and analytics to make data-informed design and product decisions. Some key metrics I focus on are activation, retention, and download-to-paid conversion.',
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
  openGraph: {
    title: 'John Walbolt',
    description:
      'My founder-led mobile apps have passed 1 million downloads on the App Store, and I continue to work on my own digital project while helping clients with theirs. I specialize in using user research and analytics to make data-informed design and product decisions. Some key metrics I focus on are activation, retention, and download-to-paid conversion.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${creatoDisplay.variable} ${playfairDisplay.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
