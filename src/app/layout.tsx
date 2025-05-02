import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans'; // Correct import for Geist Sans
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';

const geist = GeistSans({ // Use GeistSans
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

// Geist Mono is not used currently, removing to simplify
// import { GeistMono } from 'geist/font/mono';
// const geistMono = GeistMono({
//   variable: '--font-geist-mono',
//   subsets: ['latin'],
// });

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
        className={`${geist.variable} font-sans antialiased flex flex-col min-h-screen bg-gradient-to-r from-background to-secondary/30`} // Use font-sans which maps to --font-geist-sans, keep gradient
      >
        <Header />
        <main className="flex-grow container mx-auto px-4 md:px-6">{children}</main> {/* Add container and padding */}
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
