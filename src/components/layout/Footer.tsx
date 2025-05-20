import Link from "next/link";
import Image from "next/image";
import { Compass, Linkedin, Twitter, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#research" }, // "Programs" now points to the consolidated "Research" section
  // { label: 'AI Hub', href: '#research' },    // AI Hub content is now part of the "Research" section
  { label: "Teams", href: "#teams" },
  // { label: "Partners", href: "#stakeholders" },
  // { label: "Insights", href: "#blogs" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-12 md:py-16 mt-16 md:mt-24 bg-[#00143a] text-accent-foreground">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start lg:col-span-1">
            <Image
              src="/images/logo.png"
              alt="IEM Research Foundation Logo"
              width={160}
              height={50}
              className="mb-2 mx-auto md:mx-0 "
              priority
            />
          </div>
          <div className="flex flex-col items-center md:items-start lg:col-span-1 space-y-3 md:space-y-4">
            <Link
              href="#home"
              className="flex items-center space-x-2.5 mb-2 group text-decoration-none"
            >
              <span className="text-xl font-semibold text-accent-foreground">
                IEM Research Foundation
              </span>
            </Link>
            <p className="text-base text-white text-muted-foreground/80 max-w-xs">
              Transforming Research into Reality.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start lg:col-span-1">
            <h3 className="text-lg font-semibold mb-5 md:mb-6 text-accent-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2.5 md:space-y-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-base text-white text-muted-foreground/80 hover:text-primary hover:underline underline-offset-4 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start lg:col-span-1 mt-6 md:mt-0">
            <h3 className="text-lg font-semibold mb-5 md:mb-6 text-accent-foreground">
              Follow Us
            </h3>
            <div className="flex space-x-5 mb-8 md:mb-0">
              <Link
                href="#"
                className="text-white hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6 stroke-[1.5]" />
              </Link>
              <Link
                href="#"
                className="text-white hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-6 w-6 stroke-[1.5]" />
              </Link>
              <Link
                href="#"
                className="text-white hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6 stroke-[1.5]" />
              </Link>
            </div>
            <div className="mt-8 md:mt-10 w-full max-w-xs">
              <h4 className="text-md font-semibold mb-3 md:mb-4 text-accent-foreground">
                Stay Updated
              </h4>
              <form className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className={cn(
                    "flex-grow px-3 py-2 text-sm rounded-md border border-input bg-background/80 text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
                    "placeholder:text-muted-foreground"
                  )}
                  aria-label="Email for newsletter"
                />
                <Button
                  type="submit"
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto"
                >
                  Sign Up
                </Button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 pt-8 md:pt-10 text-center text-xs md:text-sm text-white text-muted-foreground/70">
          &copy; {currentYear} IEM Research Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
