import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { MentorProvider } from "@/components/mentor-provider"

export const metadata: Metadata = {
  title: 'IEM Research Foundation',
  description: 'IEM Research Foundation Website',
  icons: {
    icon: '/logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: `
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}} />
      </head>
      <body>
        <MentorProvider>
          {children}
        </MentorProvider>
        <Analytics />
      </body>
    </html>
  )
}
