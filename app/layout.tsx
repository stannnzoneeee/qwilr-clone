import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Proposals — Stanzzzone',
  description: 'Create and send beautiful client proposals',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
