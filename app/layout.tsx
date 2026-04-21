import type { Metadata, Viewport } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://wdpl.in'),
  title: {
    default: 'WDPL - Webstix Design Private Limited | Web Development Company in Tamil Nadu',
    template: '%s | WDPL - Webstix Design Private Limited',
  },
  description: 'Webstix Design Private Limited (WDPL) is a family-owned technology partner committed to innovation, growth, and creating exceptional digital experiences. Based in Tamil Nadu, India.',
  keywords: ['web development', 'web design', 'digital solutions', 'Tamil Nadu', 'India', 'WordPress', 'React.js', 'AI', 'chatbots', 'ecommerce', 'WooCommerce', 'SEO'],
  authors: [{ name: 'WDPL Team' }],
  creator: 'Webstix Design Private Limited',
  publisher: 'Webstix Design Private Limited',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://wdpl.in',
    siteName: 'WDPL - Webstix Design Private Limited',
    title: 'WDPL - Webstix Design Private Limited | Web Development Company',
    description: 'A family-owned technology partner committed to innovation, growth, and creating exceptional digital experiences.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'WDPL - Webstix Design Private Limited',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WDPL - Webstix Design Private Limited',
    description: 'A family-owned technology partner committed to innovation, growth, and creating exceptional digital experiences.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} bg-background`}>
      <head>
        <link rel="canonical" href="https://wdpl.in" />
      </head>
      <body className="font-sans antialiased min-h-screen">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
