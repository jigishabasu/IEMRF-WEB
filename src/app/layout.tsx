import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans'; // Import Geist Sans font object
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';

// GeistSans is imported directly as an object containing the variable name and class name
// No need to call it as a function like next/font/google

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
        // Directly use GeistSans.variable which contains '--font-geist-sans'
        // and GeistSans.className which adds the font-family style if needed (though globals.css handles it via variable)
        className={`${GeistSans.variable} font-sans antialiased flex flex-col min-h-screen bg-gradient-to-r from-background to-secondary/30`}
      >
        <Header />
        <main className="flex-grow container mx-auto px-4 md:px-6">{children}</main> {/* Add container and padding */}
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
