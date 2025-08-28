import { Inter } from 'next/font/google'
import './globals.css'
import AmplifyProvider from './amplify-config'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'MyQuickBio.me',
  description: 'Create your personal bio and QR code',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AmplifyProvider>
          {children}
        </AmplifyProvider>
      </body>
    </html>
  )
}