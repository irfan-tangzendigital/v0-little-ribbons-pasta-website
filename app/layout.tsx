import type { Metadata, Viewport } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { InstagramDMButton } from '@/components/instagram-dm-button'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Little Ribbons Pasta Co. | Your Pasta, Your Way',
  description: 'Build your own pasta bowl from $5. Pick your shape, sauce & toppings. Two locations in Singapore: Funan & Pasir Ris Mall.',
  keywords: ['pasta', 'singapore', 'funan', 'pasir ris', 'affordable pasta', 'build your own pasta'],
  openGraph: {
    title: 'Little Ribbons Pasta Co. | Your Pasta, Your Way',
    description: 'Build your own pasta bowl from $5. Pick your shape, sauce & toppings.',
    type: 'website',
    locale: 'en_SG',
  },
}

export const viewport: Viewport = {
  themeColor: '#C0392B',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <InstagramDMButton />
        <Analytics />
      </body>
    </html>
  )
}
