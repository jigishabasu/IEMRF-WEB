import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // Import Inter font
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils'; // Import cn utility

// Configure Inter font
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap', // Improve font loading performance
});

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
    <html lang="en" suppressHydrationWarning> {/* Add suppressHydrationWarning for theme potentially */}
      <body
        // Apply Inter font variable and base background/text colors
        className={cn(
          inter.variable, // Apply font variable correctly
          "font-sans antialiased flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300" // Use bg-background from theme
        )}
      >
        <Header />
        {/* Main content area */}
        <main className="flex-grow">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
