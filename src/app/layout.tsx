import type { Metadata } from 'next';
import { Inter, Montserrat, Roboto } from 'next/font/google'; // Import required fonts
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils'; // Import cn utility

// Configure fonts
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const montserrat = Montserrat({ // Added Montserrat
  variable: '--font-montserrat',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'], // Include necessary weights
});

const roboto = Roboto({ // Added Roboto
  variable: '--font-roboto',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '700'], // Include necessary weights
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
    <html lang="en" suppressHydrationWarning>
      <body
        // Apply all font variables and base styles
        className={cn(
          inter.variable,
          montserrat.variable, // Add Montserrat variable
          roboto.variable,     // Add Roboto variable
          "font-sans antialiased flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300" // Base styles from globals.css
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
