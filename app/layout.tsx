import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Godar Brother Consultant | Pharma Consultant Nepal',
  description:
    'Nepal-based pharmaceutical quality consultancy firm. GMP compliance, facility design, and equipment supply for US FDA, WHO-GMP, and ISO 9000 standards.',
  keywords: [
    'Pharma Consultant Nepal',
    'GMP Compliance',
    'Pharmaceutical Equipment Supplier Kathmandu',
    'Facility Design',
    'Quality Consultancy',
    'FDA Compliance Nepal',
  ],
  authors: [{ name: 'Ishwor Godar' }],
  openGraph: {
    title: 'Godar Brother Consultant | Pharmaceutical Excellence',
    description:
      'End-to-end pharmaceutical consultancy and equipment solutions for Nepal.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
