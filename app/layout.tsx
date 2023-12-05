import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react';

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Multisensory Experience Lab at Aalborg University Copenhagen (Me Lab)',
  description: 'Homepage of the Multisensory Experience Lab at Aalborg University Copenhagen. We develop novel technologies that simulate and augment the human senses with a human centered approach.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <body className={inter.className}>
        {children}
        <Analytics />
        </body>
    </html>
  )
}
