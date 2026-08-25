import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AskBuzz - AI Sales Assistant',
  description: 'The AI-powered sales assistant that closes deals faster',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
