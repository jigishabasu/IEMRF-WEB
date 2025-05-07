
"use client";

import Link from 'next/link';
import type { CSSProperties } from 'react';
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

   useEffect(() => {
    if (observer.current) observer.current.disconnect();

    let headerHeight = 64; 

    const updateMargin = () => {
      headerHeight = headerRef.current?.offsetHeight ?? headerHeight;
      const observerMargin = `-${headerHeight}px 0px -40% 0px`;

      if (observer.current) observer.current.disconnect();

      // Consistent map for href to actual section ID
      const sectionIdMapConfiguration: { [key: string]: string } = {
        // Example: if a navItem has href="#programs" but the section ID is "research-areas"
        // '#programs': 'research-areas',
        // For current navItems, direct mapping is mostly used, but this allows flexibility
      };

      observer.current = new IntersectionObserver(
        (entries) => {
          let currentTopVisibleId = ''; // This will be the ID of the element (e.g., "research", "about")
          let highestIntersectionRatio = 0;

          entries.forEach((entry) => {
              if (entry.isIntersecting) {
                  // Check if the top of the element is at or below the header bottom
                  // and it has the highest intersection ratio among those.
                  if (entry.boundingClientRect.top >= headerHeight - 15 && entry.intersectionRatio > highestIntersectionRatio) { // Adjusted threshold slightly
                    highestIntersectionRatio = entry.intersectionRatio;
                    currentTopVisibleId = entry.target.id;
                  }
              }
          });
          
          // Fallback if no section is perfectly aligned below header
          if (!currentTopVisibleId) {
              const firstIntersecting = entries.find(e => e.isIntersecting);
              if (firstIntersecting) {
                  currentTopVisibleId = firstIntersecting.target.id;
              }
          }
          
          let activeHrefTarget = ''; // This will be the href part (e.g. "home", "about")

          if (currentTopVisibleId) {
            const matchedNavItem = navItems.find(nav => {
              const navHrefWithoutHash = nav.href.substring(1);
              // Use sectionIdMapConfiguration to find the effective ID this nav item points to
              const effectiveTargetId = sectionIdMapConfiguration[nav.href] || navHrefWithoutHash;
              return effectiveTargetId === currentTopVisibleId;
            });

            if (matchedNavItem) {
              activeHrefTarget = matchedNavItem.href.substring(1);
            } else {
              // If currentTopVisibleId doesn't map through sectionIdMapConfiguration for any nav item,
              // check if it directly matches a nav item's href (without hash)
              const directMatchNavItem = navItems.find(nav => nav.href.substring(1) === currentTopVisibleId);
              if (directMatchNavItem) {
                activeHrefTarget = directMatchNavItem.href.substring(1);
              }
            }
          }
          
          if (activeHrefTarget && activeHrefTarget !== activeSection) {
            setActiveSection(activeHrefTarget);
          } else if (!currentTopVisibleId && activeSection !== 'home' && window.scrollY < 200) { 
             // If nothing is intersecting and user is near top, default to home
             setActiveSection('home');
          }
        },
        {
          rootMargin: observerMargin,
          threshold: [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1.0], // More thresholds for finer-grained detection
        }
      );

      const sections = navItems
        .map(item => {
            const id = item.href.substring(1);
            // Use sectionIdMapConfiguration to get the actual DOM ID for observation
            const targetId = sectionIdMapConfiguration[item.href] || id;
            return document.getElementById(targetId);
        })
        .filter(Boolean) as HTMLElement[]; // Type assertion

      sections.forEach((section) => {
        if (section) observer.current?.observe(section);
      });
    };
    
    const rafId = requestAnimationFrame(updateMargin); // Initial call
    window.addEventListener('resize', updateMargin); // Update on resize

    // Initial scroll check
    handleScroll();

    return () => {
        cancelAnimationFrame(rafId);
        observer.current?.disconnect();
        window.removeEventListener('resize', updateMargin);
        window.removeEventListener('scroll', handleScroll);
    };
   }, [activeSection]); // Re-run effect when activeSection changes to potentially re-evaluate


   const handleScroll = () => {
        const scrollPosition = window.scrollY;
        setIsScrolled(scrollPosition > 30); // Reduced threshold for quicker header change
   };

   useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
   }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    
    // Consistent map for href to actual section ID
    const sectionIdMapOnClick: { [key: string]: string } = {
        // 'services': 'research-areas', // Example mapping if IDs differ, key is href part
    };
    const actualTargetId = sectionIdMapOnClick[targetId] || targetId;

    const targetElement = document.getElementById(actualTargetId);
    
    if (targetElement) {
        const headerOffset = headerRef.current?.offsetHeight ?? (isScrolled ? parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height-scrolled')) : parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height-initial')));
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
        setActiveSection(targetId); 
        if (mobileMenuOpen) closeMobileMenu();
    } else if (href === "#home") {
        window.scrollTo({top: 0, behavior: 'smooth'});
        setActiveSection('home');
        if (mobileMenuOpen) closeMobileMenu();
    }
  };


  return (
    <header
        ref={headerRef}
        className={cn(
            "sticky top-0 z-50 w-full border-b transition-all duration-300 ease-in-out font-heading", // Use heading font for header
            isScrolled
                ? "border-border/40 bg-background/90 backdrop-blur-md shadow-md h-[var(--header-height-scrolled)]" // More blur, subtle shadow
                : "border-transparent bg-transparent h-[var(--header-height-initial)]" // Transparent when at top
        )}
        style={{
            '--header-height-initial': 'var(--header-height-initial)',
            '--header-height-scrolled': 'var(--header-height-scrolled)',
        } as CSSProperties}
    >
      <div className="container flex h-full items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center space-x-2.5 group" onClick={(e) => handleNavClick(e, '#home')}>
          <Compass className={cn("h-7 w-7 md:h-8 md:w-8 transition-transform duration-300 group-hover:rotate-12 stroke-[1.5]", isScrolled ? "text-primary" : "text-primary-foreground/90 hover:text-primary-foreground")} />
          <span className={cn("font-semibold text-lg md:text-xl font-heading", isScrolled ? "text-foreground" : "text-primary-foreground/90 hover:text-primary-foreground")}>
            IEMRF
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={cn(
                "px-3 py-1.5 lg:px-4 rounded-md text-sm font-medium relative transition-all duration-200 ease-in-out group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                activeSection === item.href.substring(1)
                  ? (isScrolled ? "text-primary font-semibold" : "text-white font-semibold")
                  : (isScrolled ? "text-muted-foreground hover:text-foreground" : "text-slate-200 hover:text-white"),
                "hover:bg-white/10 dark:hover:bg-black/10" // Subtle hover background
              )}
              aria-current={activeSection === item.href.substring(1) ? 'page' : undefined}
            >
              {item.label}
               <span className={cn(
                  "absolute bottom-[-2px] left-1/2 transform -translate-x-1/2 h-[3px] rounded-t-full transition-all duration-300",
                  activeSection === item.href.substring(1) ? "w-5 bg-primary" : "w-0 group-hover:w-4 group-hover:bg-primary/70"
               )}></span>
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn("p-1 rounded-md hover:bg-white/10 dark:hover:bg-black/10", isScrolled ? "text-muted-foreground" : "text-slate-200 hover:text-white")}>
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[85%] max-w-xs bg-background flex flex-col border-r">
              <div className="flex justify-between items-center p-4 border-b">
                 <Link
                    href="#home"
                    className="flex items-center space-x-2"
                    onClick={(e) => {handleNavClick(e, '#home'); closeMobileMenu();}}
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
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      "block px-3 py-2.5 text-base font-medium rounded-md transition-colors duration-150",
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
              <div className="p-3 border-t text-center text-xs text-muted-foreground">
                 © {new Date().getFullYear()} IEMRF
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

