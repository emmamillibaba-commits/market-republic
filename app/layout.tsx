import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AIChatWidget from '@/components/chat/AIChatWidget'

export const metadata: Metadata = {
  title: 'Market Republic - Multi-Vertical Super App',
  description: 'One platform for marketplace, logistics, jobs, freelancing, and publishing in Nigeria and Africa',
  keywords: 'marketplace, logistics, jobs, freelancing, publishing, Nigeria, Africa',
  openGraph: {
    title: 'Market Republic',
    description: 'One platform for marketplace, logistics, jobs, freelancing, and publishing',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-light">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <AIChatWidget />
        <Footer />
      </body>
    </html>
  )
}
