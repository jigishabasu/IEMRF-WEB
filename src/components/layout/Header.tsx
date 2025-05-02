"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Compass, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Research', href: '#research' },
  { label: 'Teams', href: '#teams' },
  { label: 'Partners', href: '#stakeholders' },
  { label: 'Insights', href: '#blogs' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const closeMobileMenu = () => setMobileMenuOpen(false);

   // Effect for Intersection Observer to track active section
   useEffect(() => {
    if (observer.current) observer.current.disconnect();

    const headerHeight = headerRef.current?.offsetHeight ?? 80;
    const observerMargin = `-${headerHeight}px 0px -40% 0px`;

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Prioritize the section most visible at the top
            const topVisibleSection = entries
                .filter(e => e.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

            if (topVisibleSection) {
              setActiveSection(topVisibleSection.target.id);
            }
          }
        });
      },
      {
        rootMargin: observerMargin,
        threshold: 0.1, // Trigger when 10% of the section is visible
      }
    );

     const sections = navItems
         .map(item => document.getElementById(item.href.substring(1)))
         .filter(Boolean);

    sections.forEach((section) => {
      if (section) observer.current?.observe(section);
    });

    return () => {
        observer.current?.disconnect();
    };
   }, []); // Only run on mount


   // Effect for handling scroll to update header style
   const handleScroll = () => {
        const scrollPosition = window.scrollY;
        setIsScrolled(scrollPosition > 50);
   };

   useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
   }, []);


  return (
    <header
        ref={headerRef}
        className={cn(
            "sticky top-0 z-50 w-full border-b transition-all duration-300 ease-in-out",
            isScrolled
                ? "border-border/40 bg-background/95 backdrop-blur-lg shadow-md h-[var(--header-height-scrolled)]"
                : "border-transparent bg-background/80 md:bg-transparent h-[var(--header-height-initial)]" // Slightly transparent background initially on mobile
        )}
        style={{
            '--header-height-initial': '6rem',
            '--header-height-scrolled': '5rem',
        } as React.CSSProperties}
    >
      <div className="container flex h-full items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="#home" className="flex items-center space-x-2.5 group" onClick={() => setActiveSection('home')}>
          <Compass className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-semibold text-xl text-foreground font-heading"> {/* Use heading font */}
            Corporate Compass
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              // Remove onClick handler to use default browser behavior
              className={cn(
                "px-3 py-2 lg:px-4 rounded-md text-sm font-medium relative transition-all duration-200 ease-in-out group",
                "hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                activeSection === item.href.substring(1)
                  ? 'text-primary font-semibold bg-primary/10' // Highlight active section
                  : 'text-foreground/80 hover:text-foreground',
                 "font-body" // Use body font for nav items
              )}
              aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
            >
              {item.label}
               {/* Underline Indicator */}
               <span className={cn(
                  "absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-1/2",
                  activeSection === item.href.substring(1) ? "w-full" : "w-0"
               )}></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation Trigger */}
        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-secondary text-foreground/80">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[85%] max-w-xs bg-background flex flex-col border-r">
              {/* Mobile Menu Header */}
              <div className="flex justify-between items-center p-5 border-b">
                 <Link
                    href="#home"
                    className="flex items-center space-x-2.5"
                    onClick={() => { closeMobileMenu(); setActiveSection('home'); }}
                 >
                    <Compass className="h-7 w-7 text-primary" />
                    <span className="font-semibold text-lg text-foreground font-heading">Corporate Compass</span> {/* Use heading font */}
                 </Link>
                  <Button variant="ghost" size="icon" onClick={closeMobileMenu} className="text-foreground/70">
                     <X className="h-5 w-5"/>
                     <span className="sr-only">Close Menu</span>
                  </Button>
              </div>
              {/* Mobile Menu Links */}
              <nav className="flex flex-col space-y-2 p-4 flex-grow overflow-y-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMobileMenu} // Close menu on click, allow default scroll
                    className={cn(
                      "block px-4 py-3 text-base font-medium rounded-md transition-colors duration-150 font-body", // Use body font
                       activeSection === item.href.substring(1)
                         ? 'bg-primary/10 text-primary font-semibold'
                         : 'text-foreground/80 hover:bg-secondary hover:text-foreground'
                    )}
                    aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              {/* Optional: Mobile Footer */}
              <div className="p-4 border-t text-center text-xs text-muted-foreground font-body"> {/* Use body font */}
                 © {new Date().getFullYear()} Corporate Compass
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
