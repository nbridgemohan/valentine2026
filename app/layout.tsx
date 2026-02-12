import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Be My Valentine? 💖',
  description: 'A cute Valentine\'s Day surprise with a playful panda',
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
