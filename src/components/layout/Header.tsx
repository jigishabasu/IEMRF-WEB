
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
  { label: 'Programs', href: '#research' }, // "Programs" now points to the consolidated "Research" section
  // { label: 'AI Hub', href: '#research' }, // AI Hub content is now part of the "Research" section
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
          
          // Map hrefs to IDs for sections that might have different display labels but same target
          const sectionIdMap: { [key: string]: string } = {
            '#services': 'research', // If "Programs" (href #services) now points to "research" ID
             // Add other mappings if necessary
          };

          let targetIdForActiveSection = currentTopVisibleId;
          const activeNavItem = navItems.find(item => item.href.substring(1) === currentTopVisibleId || sectionIdMap[item.href] === currentTopVisibleId);

          if(activeNavItem){
            targetIdForActiveSection = activeNavItem.href.substring(1);
          }


          if (targetIdForActiveSection && targetIdForActiveSection !== activeSection) {
            setActiveSection(targetIdForActiveSection);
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
        .map(item => {
            const id = item.href.substring(1);
            // Resolve mapped IDs if necessary
            const targetId = sectionIdMap[item.href] || id;
            return document.getElementById(targetId);
        })
        .filter(Boolean);

      sections.forEach((section) => {
        if (section) observer.current?.observe(section);
      });
    };
    
    const rafId = requestAnimationFrame(updateMargin);
    window.addEventListener('resize', updateMargin);

    return () => {
        cancelAnimationFrame(rafId);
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const sectionIdMap: { [key: string]: string } = {
        'services': 'research',
         // Add other mappings if necessary
    };
    const actualTargetId = sectionIdMap[targetId] || targetId;

    const targetElement = document.getElementById(actualTargetId);
    
    if (targetElement) {
        const headerOffset = headerRef.current?.offsetHeight ?? 64;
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
            "sticky top-0 z-50 w-full border-b transition-all duration-300 ease-in-out",
            isScrolled
                ? "border-border/40 bg-background/95 backdrop-blur-sm shadow-sm h-[var(--header-height-scrolled)]"
                : "border-transparent bg-background h-[var(--header-height-initial)]"
        )}
        style={{
            '--header-height-initial': 'var(--header-height-initial)',
            '--header-height-scrolled': 'var(--header-height-scrolled)',
        } as React.CSSProperties}
    >
      <div className="container flex h-full items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center space-x-2 group" onClick={(e) => handleNavClick(e, '#home')}>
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
              onClick={(e) => handleNavClick(e, item.href)}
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
                    onClick={(e) => handleNavClick(e, '#home')}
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
