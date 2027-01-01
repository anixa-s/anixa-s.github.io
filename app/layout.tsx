import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://anixa-s.github.io'),
  title: 'Anika Singh — AI/ML Researcher & Builder',
  description:
    'Anika Singh is a Grade 12 IB student, AI/ML researcher at MIT CSAIL and Synthica, and former full-stack developer intern at Daylily AI.',
  keywords: [
    'Anika Singh',
    'AI/ML researcher',
    'MIT CSAIL',
    'Synthica',
    'BlazeAI',
    'continual learning',
  ],
  authors: [{ name: 'Anika Singh' }],
  openGraph: {
    title: 'Anika Singh — AI/ML Researcher & Builder',
    description:
      'Grade 12 IB student, AI/ML researcher at MIT CSAIL and Synthica, and former full-stack developer intern at Daylily AI.',
    type: 'website',
    locale: 'en_CA',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF9F6' },
    { media: '(prefers-color-scheme: dark)', color: '#FAF9F6' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="site-body">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

