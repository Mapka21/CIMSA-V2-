import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://cimsaconstrucciones.mx'),
  title: {
    default: 'CIMSA Construcciones Industriales | Monterrey',
    template: '%s | CIMSA Construcciones',
  },
  description:
    'CIMSA Construcciones Industriales — Más de 20 años de experiencia en construcción industrial, comercial, corporativa y residencial en Monterrey y toda la República Mexicana.',
  keywords: [
    'construcción industrial',
    'Monterrey',
    'CIMSA',
    'obra civil',
    'estructura metálica',
    'construcción comercial',
    'instalaciones hidrosanitarias',
    'Nuevo León',
  ],
  authors: [{ name: 'CIMSA Construcciones Industriales' }],
  creator: 'CIMSA Construcciones Industriales',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    url: 'https://cimsaconstrucciones.mx',
    siteName: 'CIMSA Construcciones Industriales',
    title: 'CIMSA Construcciones Industriales | Monterrey',
    description:
      'Más de 20 años de experiencia en construcción industrial, comercial y residencial en Monterrey.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
