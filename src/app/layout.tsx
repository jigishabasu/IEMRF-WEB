import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Corporate Compass',
  description: 'Navigating Corporate Excellence',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        // Apply GeistSans variable and a more dynamic gradient background
        className={`${GeistSans.variable} font-sans antialiased flex flex-col min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background transition-colors duration-300`}
      >
        <Header />
        {/* Removed container from main layout, apply within page/sections if needed */}
        <main className="flex-grow">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
