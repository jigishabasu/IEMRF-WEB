"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Compass, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', href: '#home' }, // Assuming carousel acts as home anchor
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Teams', href: '#teams' },
  { label: 'Stakeholders', href: '#stakeholders' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Contact', href: '#contact' }, // Shortened label
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);
  const headerRef = useRef<HTMLElement>(null); // Ref for header height calculation

  const closeMobileMenu = () => setMobileMenuOpen(false);

   // Effect for Intersection Observer
   useEffect(() => {
    // Disconnect previous observer if it exists
    if (observer.current) observer.current.disconnect();

    // Calculate header height dynamically or use a fallback
    const headerHeight = headerRef.current?.offsetHeight ?? 80; // Increased default/fallback
    // Adjust rootMargin: top margin is negative header height, bottom margin determines trigger point from bottom
    const observerMargin = `-${headerHeight}px 0px -40% 0px`;

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
             // Prioritize the section currently most visible near the top
             // Find all intersecting sections
            const intersectingSections = entries
                .filter(e => e.isIntersecting)
                // Sort them by their top position relative to viewport
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

            // If there are intersecting sections, set the first one (highest on screen) as active
            if (intersectingSections.length > 0) {
                setActiveSection(intersectingSections[0].target.id);
            }
          }
        });
      },
      {
        // Use the calculated margin
        rootMargin: observerMargin,
        // Trigger when 10% or 50% of the element is visible within the rootMargin bounds
        threshold: [0.1, 0.5],
      }
    );

    // Observe sections linked in navItems
    const sections = navItems
        .map(item => document.getElementById(item.href.substring(1)))
        .filter(Boolean); // Filter out nulls if element not found

     // Observe the hero/home section separately if it exists and map it to 'home' id
     const homeSection = document.getElementById('home');
     if (homeSection) {
         observer.current?.observe(homeSection);
     }

    sections.forEach((section) => {
      if (section) observer.current?.observe(section);
    });

    // Initial scroll check to set initial state
    handleScroll();

    // Cleanup function to disconnect the observer
    return () => observer.current?.disconnect();
  }, []); // Empty dependency array ensures this runs once on mount and cleanup on unmount


   // Effect for handling scroll to update header style
   const handleScroll = () => {
        const scrollPosition = window.scrollY;
        // Add background earlier for better visual transition
        setIsScrolled(scrollPosition > 20);
   };

   useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
   }, []); // Empty dependency array - runs once on mount


  return (
    <header
        ref={headerRef} // Attach ref
        className={cn(
            "sticky top-0 z-50 w-full border-b transition-all duration-300 ease-in-out", // Added 'all' for smoother transitions
            isScrolled
                ? "border-border/40 bg-background/95 backdrop-blur-lg shadow-sm h-20" // Slightly taller when scrolled, more blur
                : "border-transparent bg-transparent h-24" // Taller when at top
        )}
    >
      <div className="container flex h-full items-center justify-between px-4 md:px-6"> {/* Use h-full, Standard container padding */}
        {/* Logo */}
        <Link href="#home" className="flex items-center space-x-2.5 group" onClick={() => setActiveSection('home')}>
          <Compass className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" /> {/* Slightly larger logo */}
          <span className="font-semibold text-xl text-foreground">Corporate Compass</span> {/* Use foreground, slightly larger */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-2"> {/* Slightly increased spacing */}
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => { /* Let observer primarily handle active state */ }}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium relative transition-all duration-200 ease-in-out group", // Added group class, more padding
                "hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", // Hover and focus styles
                activeSection === item.href.substring(1)
                  ? 'text-primary font-semibold bg-primary/10' // Active style: bolder, subtle bg
                  : 'text-foreground/80 hover:text-foreground' // Default style: increased contrast
              )}
              aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
            >
              {item.label}
              {/* Optional: Underline animation if desired, can be removed for cleaner look
              <span className={cn(
                  "absolute bottom-0 left-0 w-full h-0.5 bg-primary transition-transform duration-300 scale-x-0 group-hover:scale-x-50",
                  activeSection === item.href.substring(1) ? "scale-x-100" : "scale-x-0" // Full underline if active
              )}></span>
              */}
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
            <SheetContent side="left" className="p-0 w-[85%] max-w-xs bg-background flex flex-col border-r"> {/* Adjusted width, ensure border */}
              {/* Mobile Menu Header */}
              <div className="flex justify-between items-center p-5 border-b"> {/* Increased padding */}
                 <Link
                    href="#home"
                    className="flex items-center space-x-2.5"
                    onClick={() => { closeMobileMenu(); setActiveSection('home'); }} // Ensure home active on logo click
                 >
                    <Compass className="h-7 w-7 text-primary" /> {/* Consistent size */}
                    <span className="font-semibold text-lg text-foreground">Corporate Compass</span>
                 </Link>
                  <Button variant="ghost" size="icon" onClick={closeMobileMenu} className="text-foreground/70">
                     <X className="h-5 w-5"/>
                     <span className="sr-only">Close Menu</span>
                  </Button>
              </div>
              {/* Mobile Menu Links */}
              <nav className="flex flex-col space-y-2 p-4 flex-grow overflow-y-auto"> {/* Added overflow */}
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => { closeMobileMenu(); /* Observer handles active section */ }}
                    className={cn(
                      "block px-4 py-3 text-base font-medium rounded-md transition-colors duration-150", // Increased padding
                       activeSection === item.href.substring(1)
                         ? 'bg-primary/10 text-primary font-semibold' // Active style for mobile
                         : 'text-foreground/80 hover:bg-secondary hover:text-foreground' // Default mobile style
                    )}
                    aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              {/* Optional: Mobile Footer */}
              <div className="p-4 border-t text-center text-xs text-muted-foreground">
                 © {new Date().getFullYear()} Corporate Compass
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
