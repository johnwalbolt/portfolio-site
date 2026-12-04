import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'John Walbolt',
  description:
    'My mobile apps have passed 1 million downloads on the App Store, and I continue to work on my own digital project while helping clients with theirs. I specialize in using user research and analytics to make data-informed design and product decisions. Some key metrics I focus on are activation, retention, and download-to-paid conversion.',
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
      'My mobile apps have passed 1 million downloads on the App Store, and I continue to work on my own digital project while helping clients with theirs. I specialize in using user research and analytics to make data-informed design and product decisions. Some key metrics I focus on are activation, retention, and download-to-paid conversion.',
    type: 'website',
  },
}

// Paints the mobile browser chrome to match the page ground. Without it the
// address bar stays light while the page is dark, which reads as a bug on a
// phone. This is a separate `viewport` export, not a metadata field: Next 14
// moved themeColor out of `metadata` and warns if it is set there.
export const viewport: Viewport = {
  themeColor: '#222222',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
