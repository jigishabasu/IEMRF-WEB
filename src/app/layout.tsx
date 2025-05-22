import type { Metadata } from "next";
import { Inter, Montserrat, Roboto } from "next/font/google"; // Import required fonts
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils"; // Import cn utility

// Configure fonts
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "IEM Research Foundation",
  description:
    "Transforming Research into Reality - Fostering Innovation and Entrepreneurship.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* ...other head tags... */}
        <link rel="icon" href="images/favicon.png" sizes="any" />
        {/* For PNG: <link rel="icon" type="image/png" href="/favicon.png" /> */}
      </head>
      <body
        suppressHydrationWarning // Added to further suppress warnings on body attributes
        className={cn(
          inter.variable,
          montserrat.variable,
          roboto.variable,
          "font-sans antialiased flex flex-col min-h-screen transition-colors duration-300"
        )}
      >
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
