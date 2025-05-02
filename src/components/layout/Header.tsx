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
  { label: 'Contact Us', href: '#contact' },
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
    if (observer.current) observer.current.disconnect();

    const headerHeight = headerRef.current?.offsetHeight ?? 80; // Get header height or default
    const observerMargin = `-${headerHeight}px 0px -40% 0px`; // Adjust rootMargin based on header height

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Check if section is intersecting and is somewhat centered in the viewport
          if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
             // Prioritize sections higher up if multiple are intersecting
             const visibleSections = entries
                .filter(e => e.isIntersecting)
                .sort((a, b) => (a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top));

             if (visibleSections.length > 0) {
               setActiveSection(visibleSections[0].target.id);
             }
          }
        });
      },
      {
        rootMargin: observerMargin,
        threshold: [0.1, 0.5], // Trigger at different visibility levels
      }
    );

    // Observe sections linked in navItems
    const sections = navItems
        .map(item => document.getElementById(item.href.substring(1)))
        .filter(Boolean); // Filter out nulls if element not found

     // Observe the hero/home section separately if it exists
     const homeSection = document.getElementById('home');
     if (homeSection) {
         observer.current?.observe(homeSection);
     }

    sections.forEach((section) => {
      if (section) observer.current?.observe(section);
    });

    // Initial check
    handleScroll();

    return () => observer.current?.disconnect();
  }, [navItems]); // Rerun if navItems change


   // Effect for handling scroll to update header style
   const handleScroll = () => {
        const scrollPosition = window.scrollY;
        setIsScrolled(scrollPosition > 10); // Add background sooner

        // Determine active section based on scroll (fallback or refinement)
        let currentSection = '';
        const headerHeight = headerRef.current?.offsetHeight ?? 80;
        const offset = headerHeight + 20; // Add a small buffer

        navItems.forEach(item => {
            const section = document.getElementById(item.href.substring(1));
            if (section && section.offsetTop <= scrollPosition + offset) {
                currentSection = item.href.substring(1);
            }
        });

         // If near top or no section matched, default to home
         if (scrollPosition < headerHeight || !currentSection) {
             currentSection = 'home';
         }

         // Only update if observer hasn't set it recently (prevent flickering)
         // This logic might need refinement based on observer behavior
         // setActiveSection(currentSection);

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
            "sticky top-0 z-50 w-full border-b transition-colors duration-300 ease-in-out",
            isScrolled
                ? "border-border/60 bg-background/90 backdrop-blur-sm shadow-sm" // Cleaner scrolled style
                : "border-transparent bg-transparent" // Style at top
        )}
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6"> {/* Standard container padding */}
        {/* Logo */}
        <Link href="#home" className="flex items-center space-x-2 group" onClick={() => setActiveSection('home')}>
          <Compass className="h-7 w-7 text-primary transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-semibold hidden sm:inline-block text-lg">Corporate Compass</span> {/* Slightly smaller, bold */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => { /* Let observer primarily handle active state */ }}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium relative transition-colors duration-200 ease-in-out group", // Added group class
                "hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1", // Hover and focus styles
                activeSection === item.href.substring(1)
                  ? 'text-primary font-semibold' // Active style
                  : 'text-foreground/70 hover:text-foreground' // Default style
              )}
              aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
            >
              {item.label}
              {/* Underline animation for active link - subtle */}
              <span className={cn(
                  "absolute bottom-0 left-0 w-full h-0.5 bg-primary transition-transform duration-300 scale-x-0 group-hover:scale-x-50",
                  activeSection === item.href.substring(1) ? "scale-x-100" : "scale-x-0" // Full underline if active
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
            <SheetContent side="left" className="p-0 w-[85%] max-w-xs bg-background flex flex-col border-r"> {/* Adjusted width, ensure border */}
              {/* Mobile Menu Header */}
              <div className="flex justify-between items-center p-4 border-b">
                 <Link
                    href="#home"
                    className="flex items-center space-x-2"
                    onClick={() => { closeMobileMenu(); /* Let observer handle active */ }}
                 >
                    <Compass className="h-6 w-6 text-primary" />
                    <span className="font-semibold text-lg">Corporate Compass</span>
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
                    onClick={() => { closeMobileMenu(); /* Let observer handle active */ }}
                    className={cn(
                      "block px-3 py-2.5 text-base font-medium rounded-md transition-colors duration-150",
                       activeSection === item.href.substring(1)
                         ? 'bg-primary/10 text-primary' // Active style for mobile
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
