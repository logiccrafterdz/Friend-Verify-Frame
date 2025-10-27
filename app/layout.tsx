import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Friend Verify Frame',
  description: 'A secure Farcaster Mini App to verify friendships with cryptographic proof',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}