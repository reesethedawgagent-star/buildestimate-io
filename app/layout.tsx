import type { Metadata } from 'next'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Free Contractor Calculators | BuildEstimate.io',
  description: 'Free, accurate calculators for contractors, GCs, and tradespeople. Markup, material cost, labor, concrete, roofing, and more. No signup required.',
  metadataBase: new URL('https://buildestimate.io'),
  openGraph: {
    siteName: 'BuildEstimate.io',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
