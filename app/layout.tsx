import './globals.css'
import { Inter } from 'next/font/google'
import { ReactNode } from 'react' // Add this import

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'SAHARA - Mental Health Support',
  description: 'Your safe space for mental health support, guidance, and peer connection.',
}

// Add proper type for children
interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}