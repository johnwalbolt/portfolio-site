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
  // Both tab sizes are declared so the browser picks one rather than
  // downscaling the 32px mark, which blurs the W. The Apple icon is its own
  // file at 180px: the previous setup pointed iOS at the 32px favicon, which
  // it then upscaled 5.6x onto the home screen.
  icons: {
    icon: [
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
  },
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
