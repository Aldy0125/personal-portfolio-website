import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ 
  variable: '--font-geist-sans', 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700']
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Aldy Putra Manurung | IoT & Embedded System Enthusiast',
  description: 'Portofolio Aldy Putra Manurung - Mahasiswa Teknik Elektro Institut Teknologi Del. Fokus pada IoT, Embedded System, Robotika, dan AI Dashboard.',
  generator: 'v0.app',
  keywords: ['IoT', 'Embedded System', 'Robotika', 'Arduino', 'ESP32', 'RFID', 'AI Dashboard', 'Teknik Elektro'],
  authors: [{ name: 'Aldy Putra Manurung' }],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport = {
  themeColor: '#FFFFFF',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
