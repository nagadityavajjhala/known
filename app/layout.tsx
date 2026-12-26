import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Barlow, Bodoni_Moda } from 'next/font/google'
import { site } from '@/lib/content'
import './globals.css'

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  variable: '--font-bodoni',
  style: ['normal', 'italic'],
  display: 'swap',
})

const barlow = Barlow({
  subsets: ['latin'],
  variable: '--font-barlow',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const title = 'Nag Aditya Vajjhala — Artist, Designer & Writer'
const description =
  'A cinematic portfolio of movie posters, fine art, writing and designed objects by Nag Aditya Vajjhala — artist, designer, IBDP graduate and founder of Vara. Bhubaneswar + global.'

export const metadata: Metadata = {
  metadataBase: new URL('https://nagadityavajjhala.github.io'),
  title: {
    default: title,
    template: '%s — Nag Aditya Vajjhala',
  },
  description,
  applicationName: 'Nag Aditya Vajjhala — Portfolio',
  authors: [{ name: 'Nag Aditya Vajjhala', url: site.links.site }],
  keywords: [
    'Nag Aditya Vajjhala',
    'Aditya Vajjhala',
    'Adixmp',
    'artist',
    'designer',
    'writer',
    'movie posters',
    'fine art',
    'graphic design',
    'IB Visual Arts',
    'portfolio',
    'Vara',
    'Bhubaneswar',
  ],
  alternates: { canonical: site.links.site },
  openGraph: {
    type: 'website',
    title,
    description,
    url: site.links.site,
    siteName: 'Nag Aditya Vajjhala',
    locale: 'en_IN',
    images: [
      {
        url: '/known/hero.webp',
        width: 1800,
        height: 1799,
        alt: 'Grainy red and orange portrait of Nag Aditya Vajjhala',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/known/hero.webp'],
  },
  icons: {
    icon: [{ url: '/known/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/known/apple-icon.png' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ede3d0' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0807' },
  ],
}

const themeScript = `(function(){try{var t=localStorage.getItem('nav-theme');document.documentElement.dataset.theme=t==='light'?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nag Aditya Vajjhala',
  alternateName: 'Adixmp',
  jobTitle: 'Artist, Designer & Writer',
  email: `mailto:${site.email}`,
  telephone: site.phoneHref,
  nationality: 'Indian',
  url: site.links.site,
  image: `${site.links.site}hero.webp`,
  sameAs: [site.links.linkedin, site.links.instagram, site.links.medium, site.links.vara],
  alumniOf: [
    'Jagran Lakecity University, Bhopal',
    'Indus International School Bangalore',
    'Miras International School, Almaty',
    'The Aga Khan Academy, Hyderabad',
    "International School of Dhaka",
    "International School of Penang (Uplands)",
  ],
  knowsAbout: ['Painting', 'Poster Design', 'Graphic Design', 'Digital Illustration', 'Photography', '3D Modelling'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${bodoni.variable} ${barlow.variable} bg-background`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-svh bg-background font-sans text-foreground antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
