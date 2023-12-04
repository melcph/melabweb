import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react';

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Multisensory Experience Lab at Aalborg University Copenhagen (Me Lab)',
  description: 'Homepage of the Multisensory Experience Lab at Aalborg University Copenhagen',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <link
        rel="icon"
        href="/melabcolor.png"
        type="image/png"
        sizes="any"
      />
      <body className={inter.className}>
        {children}
        <Analytics />
        </body>
    </html>
  )
}
