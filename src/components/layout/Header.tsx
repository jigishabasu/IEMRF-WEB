"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Compass } from 'lucide-react';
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
  const observer = useRef<IntersectionObserver | null>(null);

  const closeMobileMenu = () => setMobileMenuOpen(false);

   // Effect for Intersection Observer
   useEffect(() => {
    // Disconnect previous observer if it exists
    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) { // Adjust threshold as needed
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-10% 0px -50% 0px', // Adjust rootMargin to trigger slightly before/after section hits top
        threshold: 0.5, // Trigger when 50% of the section is visible
      }
    );

    const sections = navItems.map(item => document.getElementById(item.href.substring(1))).filter(Boolean);
    sections.forEach((section) => {
      if (section) observer.current?.observe(section);
    });

    // Special handling for Home section (top of page)
    const homeElement = document.getElementById('home');
     if (homeElement && window.scrollY < homeElement.offsetHeight / 2 ) {
         setActiveSection('home');
     }


    // Cleanup function
    return () => {
      observer.current?.disconnect();
    };
  }, []); // Run only once on mount


   // Effect for handling scroll to update active section when observer might not catch quick scrolls
   useEffect(() => {
    const handleScroll = () => {
        let currentSection = 'home';
        const scrollPosition = window.scrollY;
        const offset = 150; // Adjust this offset based on header height and desired trigger point

        navItems.forEach(item => {
            const section = document.getElementById(item.href.substring(1));
            if (section && section.offsetTop <= scrollPosition + offset) {
                currentSection = item.href.substring(1);
            }
        });

        // Ensure 'home' is active if scrolled very close to the top
        if (scrollPosition < 100) {
            currentSection = 'home';
        }

        setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
   }, []);


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 items-center"> {/* Increased height slightly */}
        <Link href="#home" className="mr-6 flex items-center space-x-2" onClick={() => setActiveSection('home')}>
          <Compass className="h-7 w-7 text-primary" /> {/* Slightly larger icon */}
          <span className="font-bold hidden sm:inline-block text-lg">Corporate Compass</span> {/* Larger text */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden flex-1 items-center space-x-1 md:flex"> {/* Reduced space */}
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setActiveSection(item.href.substring(1))}
              className={cn(
                "px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ease-in-out",
                "hover:bg-primary/10 hover:text-primary",
                activeSection === item.href.substring(1)
                  ? 'text-primary font-semibold bg-primary/5' // Active style
                  : 'text-foreground/70' // Default style
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation */}
        <div className="flex flex-1 items-center justify-end space-x-4 md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-accent/10">
                <Menu className="h-6 w-6" /> {/* Slightly larger menu icon */}
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 w-64 sm:w-72"> {/* Adjusted width */}
              <Link
                href="#home"
                className="flex items-center space-x-2 mb-8 px-4" // Added padding
                onClick={() => { closeMobileMenu(); setActiveSection('home'); }}
              >
                 <Compass className="h-7 w-7 text-primary" />
                 <span className="font-bold text-lg">Corporate Compass</span>
              </Link>
              <div className="flex flex-col space-y-2"> {/* Reduced space */}
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => { closeMobileMenu(); setActiveSection(item.href.substring(1)); }} // Ensure active section is set on click
                    className={cn(
                      "block px-4 py-3 text-base font-medium rounded-md transition-colors duration-150", // Increased padding, base text size
                       activeSection === item.href.substring(1)
                         ? 'bg-primary/10 text-primary' // Active style for mobile
                         : 'text-foreground/80 hover:bg-accent/10 hover:text-accent-foreground' // Default mobile style
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
