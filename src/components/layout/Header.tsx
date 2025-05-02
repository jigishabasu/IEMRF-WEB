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

    let headerHeight = 64; // Default scrolled height (var(--header-height-scrolled))

    const updateMargin = () => {
      // Read the actual computed height of the header
      headerHeight = headerRef.current?.offsetHeight ?? headerHeight;
      const observerMargin = `-${headerHeight}px 0px -40% 0px`; // Adjust rootMargin based on actual header height

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver(
        (entries) => {
          let currentTopVisibleId = '';
          let highestIntersectionRatio = 0;

          entries.forEach((entry) => {
              if (entry.isIntersecting) {
                  // Check if this section is more visible at the top than the current best
                  if (entry.boundingClientRect.top >= headerHeight - 10 && entry.intersectionRatio > highestIntersectionRatio) {
                    highestIntersectionRatio = entry.intersectionRatio;
                    currentTopVisibleId = entry.target.id;
                  }
              }
          });

          // Fallback to the first intersecting if no section is near the top
          if (!currentTopVisibleId) {
              const firstIntersecting = entries.find(e => e.isIntersecting);
              if (firstIntersecting) {
                  currentTopVisibleId = firstIntersecting.target.id;
              }
          }

          if (currentTopVisibleId && currentTopVisibleId !== activeSection) {
            setActiveSection(currentTopVisibleId);
          } else if (!currentTopVisibleId && activeSection !== 'home' && window.scrollY < 200) {
             // If nothing is intersecting near the top and user is near the top of page, default to home
             setActiveSection('home');
          }
        },
        {
          rootMargin: observerMargin,
          threshold: [0, 0.1, 0.5, 0.9, 1.0], // More thresholds for better accuracy
        }
      );

      const sections = navItems
        .map(item => document.getElementById(item.href.substring(1)))
        .filter(Boolean);

      sections.forEach((section) => {
        if (section) observer.current?.observe(section);
      });
    };

    // Use requestAnimationFrame to ensure layout is calculated before getting height
    requestAnimationFrame(updateMargin);
    window.addEventListener('resize', updateMargin);

    return () => {
        observer.current?.disconnect();
        window.removeEventListener('resize', updateMargin);
    };
   }, [activeSection]); // Re-run observer setup less frequently, maybe only on mount/unmount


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
                ? "border-border/40 bg-background/95 backdrop-blur-sm shadow-sm h-[var(--header-height-scrolled)]" // Subtle blur, lighter shadow
                : "border-transparent bg-background h-[var(--header-height-initial)]" // Solid white background initially
        )}
        style={{
            '--header-height-initial': '5rem', // 80px
            '--header-height-scrolled': '4rem', // 64px
            // MD+ overrides via CSS vars in globals.css
        } as React.CSSProperties}
    >
      <div className="container flex h-full items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="#home" className="flex items-center space-x-2 group" onClick={() => {setActiveSection('home'); window.scrollTo({top: 0, behavior: 'smooth'});}}>
          <Compass className="h-7 w-7 md:h-8 md:w-8 text-primary transition-transform duration-300 group-hover:rotate-12 stroke-[1.5]" /> {/* Primary color icon */}
          <span className="font-semibold text-lg md:text-xl text-foreground font-heading"> {/* Use heading font */}
            Corporate Compass
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => {
                  e.preventDefault(); // Prevent default anchor jump
                  const targetElement = document.getElementById(item.href.substring(1));
                  if (targetElement) {
                      // Calculate position considering header height
                      const headerOffset = headerRef.current?.offsetHeight ?? 64; // Use actual or default scrolled height
                      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                      const offsetPosition = elementPosition - headerOffset;

                      window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                      });
                      setActiveSection(item.href.substring(1)); // Manually set active section on click
                  }
              }}
              className={cn(
                "px-3 py-2 lg:px-4 rounded-md text-sm font-medium relative transition-all duration-200 ease-in-out group",
                "hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                activeSection === item.href.substring(1)
                  ? 'text-primary font-semibold' // Just text color for active
                  : 'text-muted-foreground hover:text-foreground', // Muted text, foreground on hover
                 "font-default" // Use default font
              )}
              aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
            >
              {item.label}
               {/* Underline Indicator for Active State */}
               <span className={cn(
                  "absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-primary transition-all duration-300",
                  activeSection === item.href.substring(1) ? "w-4" : "w-0 group-hover:w-3" // Active wider, hover subtle
               )}></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Navigation Trigger */}
        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-secondary text-muted-foreground p-1 rounded-md"> {/* Adjusted colors */}
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[85%] max-w-xs bg-background flex flex-col border-r">
              {/* Mobile Menu Header */}
              <div className="flex justify-between items-center p-4 border-b"> {/* Reduced padding */}
                 <Link
                    href="#home"
                    className="flex items-center space-x-2"
                    onClick={() => { closeMobileMenu(); setActiveSection('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }}
                 >
                    <Compass className="h-6 w-6 text-primary" /> {/* Primary color icon */}
                    <span className="font-semibold text-lg text-foreground font-heading">Corporate Compass</span> {/* Use heading font */}
                 </Link>
                  <Button variant="ghost" size="icon" onClick={closeMobileMenu} className="text-muted-foreground p-1 rounded-md"> {/* Adjusted colors */}
                     <X className="h-5 w-5"/>
                     <span className="sr-only">Close Menu</span>
                  </Button>
              </div>
              {/* Mobile Menu Links */}
              <nav className="flex flex-col space-y-1 p-3 flex-grow overflow-y-auto"> {/* Reduced space and padding */}
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                        e.preventDefault();
                        closeMobileMenu();
                        const targetElement = document.getElementById(item.href.substring(1));
                         if (targetElement) {
                            const headerOffset = 64; // Use default mobile scrolled height
                            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                            const offsetPosition = elementPosition - headerOffset;

                            window.scrollTo({
                                top: offsetPosition,
                                behavior: 'smooth'
                            });
                             setActiveSection(item.href.substring(1)); // Manually set active section
                         }
                    }}
                    className={cn(
                      "block px-3 py-2.5 text-base font-medium rounded-md transition-colors duration-150 font-default", // Adjusted padding, default font
                       activeSection === item.href.substring(1)
                         ? 'bg-primary/10 text-primary font-semibold' // Use primary color for active
                         : 'text-muted-foreground hover:bg-secondary hover:text-foreground active:bg-secondary' // Muted text
                    )}
                    aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              {/* Mobile Footer */}
              <div className="p-3 border-t text-center text-xs text-muted-foreground font-default"> {/* Reduced padding, default font */}
                 © {new Date().getFullYear()} Corporate Compass
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

    