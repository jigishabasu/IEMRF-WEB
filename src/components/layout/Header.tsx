"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Compass, X } from 'lucide-react'; // Added X icon
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', href: '#home' },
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
  const [isScrolled, setIsScrolled] = useState(false); // Track scroll state
  const observer = useRef<IntersectionObserver | null>(null);

  const closeMobileMenu = () => setMobileMenuOpen(false);

   // Effect for Intersection Observer
   useEffect(() => {
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.4) { // Adjusted threshold
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -50% 0px', // Adjust rootMargin
        threshold: 0.4, // Trigger earlier
      }
    );

    const sections = navItems.map(item => document.getElementById(item.href.substring(1))).filter(Boolean);
    sections.forEach((section) => {
      if (section) observer.current?.observe(section);
    });

     // Initial check for home section based on scroll position
     handleScroll();

    return () => observer.current?.disconnect();
  }, []);


   // Effect for handling scroll to update active section and header style
   const handleScroll = () => {
        let currentSection = 'home';
        const scrollPosition = window.scrollY;
        const offset = 100; // Header height + buffer

        // Update active section based on scroll position
        navItems.forEach(item => {
            const section = document.getElementById(item.href.substring(1));
            // Check if section exists and its top is above the offset point
            if (section && section.offsetTop <= scrollPosition + offset) {
                currentSection = item.href.substring(1);
            }
        });

        // Prioritize 'home' if very close to the top
        if (scrollPosition < offset) {
            currentSection = 'home';
        }
        setActiveSection(currentSection);

        // Update header style based on scroll position
        setIsScrolled(scrollPosition > 50); // Add background blur/shadow after scrolling down a bit
    };

   useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true }); // Use passive listener
    handleScroll(); // Initial check

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
   }, []);


  return (
    <header
        className={cn(
            "sticky top-0 z-50 w-full border-b transition-all duration-300 ease-in-out",
            isScrolled
                ? "border-border/40 bg-background/80 backdrop-blur-lg shadow-md" // Style when scrolled
                : "border-transparent bg-transparent" // Style at top
        )}
    >
      <div className="container flex h-16 items-center justify-between"> {/* Use justify-between */}
        {/* Logo */}
        <Link href="#home" className="flex items-center space-x-2" onClick={() => setActiveSection('home')}>
          <Compass className="h-7 w-7 text-primary transition-transform duration-300 hover:rotate-12" /> {/* Added hover effect */}
          <span className="font-bold hidden sm:inline-block text-xl">Corporate Compass</span> {/* Larger text */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1"> {/* Reduced space */}
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setActiveSection(item.href.substring(1))}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium relative transition-all duration-200 ease-in-out",
                "hover:text-primary",
                activeSection === item.href.substring(1)
                  ? 'text-primary font-semibold' // Active style
                  : 'text-foreground/70 hover:text-foreground' // Default style
              )}
              aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
            >
              {item.label}
              {/* Underline animation for active link */}
              {activeSection === item.href.substring(1) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-primary rounded-full transition-all duration-300"></span>
              )}
               {/* Subtle background highlight on hover for non-active */}
              <span className={cn(
                "absolute inset-0 rounded-md bg-primary/5 opacity-0 transition-opacity duration-200",
                 activeSection !== item.href.substring(1) ? "group-hover:opacity-100" : ""
              )}></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation Trigger */}
        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-accent/10 text-foreground/80">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-72 bg-background flex flex-col"> {/* Full height, flex column */}
              {/* Mobile Menu Header */}
              <div className="flex justify-between items-center p-4 border-b">
                 <Link
                    href="#home"
                    className="flex items-center space-x-2"
                    onClick={() => { closeMobileMenu(); setActiveSection('home'); }}
                 >
                    <Compass className="h-7 w-7 text-primary" />
                    <span className="font-bold text-lg">Corporate Compass</span>
                 </Link>
                  <Button variant="ghost" size="icon" onClick={closeMobileMenu} className="text-foreground/70">
                     <X className="h-5 w-5"/>
                     <span className="sr-only">Close Menu</span>
                  </Button>
              </div>
              {/* Mobile Menu Links */}
              <nav className="flex flex-col space-y-1 p-4 flex-grow">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => { closeMobileMenu(); setActiveSection(item.href.substring(1)); }}
                    className={cn(
                      "block px-3 py-3 text-base font-medium rounded-md transition-colors duration-150",
                       activeSection === item.href.substring(1)
                         ? 'bg-primary/10 text-primary' // Active style for mobile
                         : 'text-foreground/80 hover:bg-accent/10 hover:text-accent-foreground' // Default mobile style
                    )}
                    aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
