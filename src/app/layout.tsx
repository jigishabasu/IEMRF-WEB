import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans'; // Correct import
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils'; // Import cn utility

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
        // Apply GeistSans variable and base background/text colors
        className={cn(
          GeistSans.variable, // Apply font variable correctly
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
