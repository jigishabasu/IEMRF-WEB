
"use client";

import Link from 'next/link';
import Image from 'next/image'; // Import next/image
import type { CSSProperties } from 'react';
import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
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

      const sectionIdMapConfiguration: { [key: string]: string } = {};

      observer.current = new IntersectionObserver(
        (entries) => {
          let currentTopVisibleId = '';
          let highestIntersectionRatio = 0;

          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (entry.boundingClientRect.top >= headerHeight - 15 && entry.intersectionRatio > highestIntersectionRatio) {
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

          let activeHrefTarget = '';

          if (currentTopVisibleId) {
            const matchedNavItem = navItems.find(nav => {
              const navHrefWithoutHash = nav.href.substring(1);
              const effectiveTargetId = sectionIdMapConfiguration[nav.href] || navHrefWithoutHash;
              return effectiveTargetId === currentTopVisibleId;
            });

            if (matchedNavItem) {
              activeHrefTarget = matchedNavItem.href.substring(1);
            } else {
              const directMatchNavItem = navItems.find(nav => nav.href.substring(1) === currentTopVisibleId);
              if (directMatchNavItem) {
                activeHrefTarget = directMatchNavItem.href.substring(1);
              }
            }
          }

          if (activeHrefTarget && activeHrefTarget !== activeSection) {
            setActiveSection(activeHrefTarget);
          } else if (!currentTopVisibleId && activeSection !== 'home' && window.scrollY < 200) {
            setActiveSection('home');
          }
        },
        {
          rootMargin: observerMargin,
          threshold: [0, 0.1, 0.25, 0.5, 0.75, 0.9, 1.0],
        }
      );

      const sections = navItems
        .map(item => {
          const id = item.href.substring(1);
          const targetId = sectionIdMapConfiguration[item.href] || id;
          return document.getElementById(targetId);
        })
        .filter(Boolean) as HTMLElement[];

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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const sectionIdMapOnClick: { [key: string]: string } = {};
    const actualTargetId = sectionIdMapOnClick[targetId] || targetId;
    const targetElement = document.getElementById(actualTargetId);

    if (targetElement) {
      const headerOffset = headerRef.current?.offsetHeight ?? parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height-scrolled'));
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(targetId);
      if (mobileMenuOpen) closeMobileMenu();
    } else if (href === "#home") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      if (mobileMenuOpen) closeMobileMenu();
    }
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300 ease-in-out font-heading",
        "border-border/40 bg-background/95 backdrop-blur-lg shadow-lg h-[var(--header-height-scrolled)]" // Permanent background
      )}
      style={{
        '--header-height-scrolled': 'var(--header-height-scrolled)', // Ensure this var is primary for height
      } as CSSProperties}
    >
      <div className="container flex h-full items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center group" onClick={(e) => handleNavClick(e, '#home')}>
          <Image
            src="/images/logo.png" // Path to the new logo
            alt="IEM Research Foundation Logo"
            data-ai-hint="foundation logo"
            width={160} // Adjusted width
            height={45} // Adjusted height to maintain aspect ratio closer to original
            className="h-9 md:h-11 w-auto object-contain" // Control display size, ensure it fits
            priority
          />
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
                  ? "text-primary font-semibold" // Always use "scrolled" active style
                  : "text-muted-foreground hover:text-foreground", // Always use "scrolled" inactive style
                "hover:bg-accent/50 dark:hover:bg-accent/30" // Subtle hover background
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
              <Button variant="ghost" size="icon" className="p-1 rounded-md hover:bg-accent/50 dark:hover:bg-accent/30 text-muted-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[85%] max-w-xs bg-background flex flex-col border-r">
              <div className="flex justify-between items-center p-4 border-b">
                <Link
                  href="#home"
                  className="flex items-center space-x-2"
                  onClick={(e) => { handleNavClick(e, '#home'); closeMobileMenu(); }}
                >
                  <Image
                    src="/images/logo.png" // Path to the new logo
                    alt="IEM Research Foundation Logo"
                    data-ai-hint="foundation logo"
                    width={120} // Slightly smaller for mobile sheet
                    height={34}
                    className="h-8 w-auto object-contain"
                  />
                </Link>
                <Button variant="ghost" size="icon" onClick={closeMobileMenu} className="text-muted-foreground p-1 rounded-md">
                  <X className="h-5 w-5" />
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
