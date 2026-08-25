import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Space_Grotesk } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://anikasingh.dev'),
  title: 'Anika Singh — AI Researcher, Developer & Founder',
  description:
    'Anika Singh is a high school AI researcher, software developer, and founder based in Toronto, Canada — building tools at the intersection of machine learning and human curiosity.',
  keywords: [
    'Anika Singh',
    'AI researcher',
    'software developer',
    'founder',
    'Toronto',
    'machine learning',
  ],
  authors: [{ name: 'Anika Singh' }],
  openGraph: {
    title: 'Anika Singh — AI Researcher, Developer & Founder',
    description:
      'High school AI researcher, software developer, and founder based in Toronto, Canada.',
    type: 'website',
    locale: 'en_CA',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#26262b' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
