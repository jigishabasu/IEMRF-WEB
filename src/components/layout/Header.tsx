
"use client";

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Compass, X } from 'lucide-react'; // Using Compass as a placeholder for IEMRF logo
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#services' }, // Updated from Services to Programs
  { label: 'AI Hub', href: '#research' },    // Updated from Research to AI Hub
  { label: 'Teams', href: '#teams' },
  { label: 'Partners', href: '#stakeholders' }, // Updated from Stakeholders
  { label: 'Insights', href: '#blogs' },      // Updated from Blogs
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
      headerHeight = headerRef.current?.offsetHeight ?? headerHeight;
      const observerMargin = `-${headerHeight}px 0px -40% 0px`;

      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver(
        (entries) => {
          let currentTopVisibleId = '';
          let highestIntersectionRatio = 0;

          entries.forEach((entry) => {
              if (entry.isIntersecting) {
                  if (entry.boundingClientRect.top >= headerHeight - 10 && entry.intersectionRatio > highestIntersectionRatio) {
                    highestIntersectionRatio = entry.intersectionRatio;
                    currentTopVisibleId = entry.target.id;
                  }
              }
          });

          if (!currentTopVisibleId) {
              const firstIntersecting = entries.find(e => e.isIntersecting);
              if (firstIntersecting) {
                  currentTopVisibleId = firstIntersecting.target.id;
              }
          }

          if (currentTopVisibleId && currentTopVisibleId !== activeSection) {
            setActiveSection(currentTopVisibleId);
          } else if (!currentTopVisibleId && activeSection !== 'home' && window.scrollY < 200) {
             setActiveSection('home');
          }
        },
        {
          rootMargin: observerMargin,
          threshold: [0, 0.1, 0.5, 0.9, 1.0],
        }
      );

      const sections = navItems
        .map(item => document.getElementById(item.href.substring(1)))
        .filter(Boolean);

      sections.forEach((section) => {
        if (section) observer.current?.observe(section);
      });
    };

    requestAnimationFrame(updateMargin);
    window.addEventListener('resize', updateMargin);

    return () => {
        observer.current?.disconnect();
        window.removeEventListener('resize', updateMargin);
    };
   }, [activeSection]);


   const handleScroll = () => {
        const scrollPosition = window.scrollY;
        setIsScrolled(scrollPosition > 50);
   };

   useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); 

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
                ? "border-border/40 bg-background/95 backdrop-blur-sm shadow-sm h-[var(--header-height-scrolled)]"
                : "border-transparent bg-background h-[var(--header-height-initial)]"
        )}
        style={{
            '--header-height-initial': '5rem',
            '--header-height-scrolled': '4rem',
        } as React.CSSProperties}
    >
      <div className="container flex h-full items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center space-x-2 group" onClick={() => {setActiveSection('home'); window.scrollTo({top: 0, behavior: 'smooth'});}}>
          <Compass className="h-7 w-7 md:h-8 md:w-8 text-primary transition-transform duration-300 group-hover:rotate-12 stroke-[1.5]" />
          <span className="font-semibold text-lg md:text-xl text-foreground font-heading">
            IEMRF
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => {
                  e.preventDefault(); 
                  const targetElement = document.getElementById(item.href.substring(1));
                  if (targetElement) {
                      const headerOffset = headerRef.current?.offsetHeight ?? 64;
                      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                      const offsetPosition = elementPosition - headerOffset;

                      window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                      });
                      setActiveSection(item.href.substring(1)); 
                  }
              }}
              className={cn(
                "px-3 py-2 lg:px-4 rounded-md text-sm font-medium relative transition-all duration-200 ease-in-out group",
                "hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                activeSection === item.href.substring(1)
                  ? 'text-primary font-semibold' 
                  : 'text-muted-foreground hover:text-foreground',
                 "font-default"
              )}
              aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
            >
              {item.label}
               <span className={cn(
                  "absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 bg-primary transition-all duration-300",
                  activeSection === item.href.substring(1) ? "w-4" : "w-0 group-hover:w-3"
               )}></span>
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-secondary text-muted-foreground p-1 rounded-md">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[85%] max-w-xs bg-background flex flex-col border-r">
              <div className="flex justify-between items-center p-4 border-b">
                 <Link
                    href="#home"
                    className="flex items-center space-x-2"
                    onClick={() => { closeMobileMenu(); setActiveSection('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }}
                 >
                    <Compass className="h-6 w-6 text-primary" />
                    <span className="font-semibold text-lg text-foreground font-heading">IEMRF</span>
                 </Link>
                  <Button variant="ghost" size="icon" onClick={closeMobileMenu} className="text-muted-foreground p-1 rounded-md">
                     <X className="h-5 w-5"/>
                     <span className="sr-only">Close Menu</span>
                  </Button>
              </div>
              <nav className="flex flex-col space-y-1 p-3 flex-grow overflow-y-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                        e.preventDefault();
                        closeMobileMenu();
                        const targetElement = document.getElementById(item.href.substring(1));
                         if (targetElement) {
                            const headerOffset = 64; 
                            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                            const offsetPosition = elementPosition - headerOffset;

                            window.scrollTo({
                                top: offsetPosition,
                                behavior: 'smooth'
                            });
                             setActiveSection(item.href.substring(1)); 
                         }
                    }}
                    className={cn(
                      "block px-3 py-2.5 text-base font-medium rounded-md transition-colors duration-150 font-default",
                       activeSection === item.href.substring(1)
                         ? 'bg-primary/10 text-primary font-semibold'
                         : 'text-muted-foreground hover:bg-secondary hover:text-foreground active:bg-secondary'
                    )}
                    aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="p-3 border-t text-center text-xs text-muted-foreground font-default">
                 © {new Date().getFullYear()} IEMRF
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
