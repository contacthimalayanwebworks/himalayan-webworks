import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Himalayan Webworks | Web Solutions for Jammu & Kashmir',
  description: 'Professional web development, e-commerce, and digital solutions for businesses in Jammu, Kashmir, and Ladakh. From Srinagar to Jammu, we bring your business online.',
  keywords: 'web development, Jammu, Kashmir, Srinagar, e-commerce, digital marketing, Ladakh, website design',
  authors: [{ name: 'Himalayan Webworks' }],
  openGraph: {
    title: 'Himalayan Webworks',
    description: 'Web solutions crafted for the mountains',
    type: 'website',
  },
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
