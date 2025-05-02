import Link from 'next/link';
import { Compass, Linkedin, Twitter, Github } from 'lucide-react'; // Minimalist icons
import { Button } from '@/components/ui/button'; // Import Button
import { Input } from '@/components/ui/input'; // Import Input
import { cn } from '@/lib/utils';

// Update nav items to match header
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

export function Footer() {
  return (
    <footer className="py-12 md:py-16 mt-16 md:mt-24 bg-accent text-accent-foreground"> {/* Use Accent color (Navy) */}
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16 text-center md:text-left"> {/* Adjusted grid cols, gap, margin */}
          {/* Column 1: Brand/Logo */}
          <div className="flex flex-col items-center md:items-start lg:col-span-1 space-y-3 md:space-y-4"> {/* Adjusted space */}
             <Link href="#home" className="flex items-center space-x-2.5 mb-2 group text-decoration-none">
               {/* Use primary color for logo icon or white if accent is dark */}
               <Compass className="h-7 w-7 text-primary-foreground transition-transform duration-300 group-hover:rotate-12 stroke-[1.5]" /> {/* White icon */}
               <span className="text-xl font-semibold text-accent-foreground">Corporate Compass</span> {/* White text */}
             </Link>
             <p className="text-base text-muted-foreground/80 max-w-xs"> {/* Slightly lighter muted text */}
               Navigating Corporate Excellence.
             </p>
          </div>

           {/* Column 2: Quick Links */}
           <div className="flex flex-col items-center md:items-start lg:col-span-1">
            <h3 className="text-lg font-semibold mb-5 md:mb-6 text-accent-foreground">Quick Links</h3> {/* White text */}
            <ul className="space-y-2.5 md:space-y-3"> {/* Adjusted space */}
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-base text-muted-foreground/80 hover:text-primary hover:underline underline-offset-4 transition-colors duration-200" /* Muted text, Primary hover */
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col items-center md:items-start lg:col-span-1">
             <h3 className="text-lg font-semibold mb-5 md:mb-6 text-accent-foreground">Contact</h3> {/* White text */}
             <address className="not-italic space-y-2.5 md:space-y-3 text-base text-muted-foreground/80"> {/* Muted text */}
                 <p>123 Business Rd, Suite 400</p>
                 <p>Metropolis, ST 12345</p>
                 <p className="hover:text-primary transition-colors pt-1">
                    <a href="mailto:info@corporatecompass.com">info@corporatecompass.com</a>
                 </p>
                 <p className="hover:text-primary transition-colors">
                    <a href="tel:+11234567890">(123) 456-7890</a>
                 </p>
             </address>
          </div>

           {/* Column 4: Social Media & Newsletter */}
          <div className="flex flex-col items-center md:items-start lg:col-span-1 mt-6 md:mt-0"> {/* Added margin top for mobile */}
            <h3 className="text-lg font-semibold mb-5 md:mb-6 text-accent-foreground">Follow Us</h3> {/* White text */}
            <div className="flex space-x-5 mb-8 md:mb-0"> {/* Added margin bottom for mobile */}
              <Link href="#" className="text-muted-foreground/80 hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 stroke-[1.5]" /> {/* Muted icons, Primary hover */}
              </Link>
              <Link href="#" className="text-muted-foreground/80 hover:text-primary transition-colors" aria-label="Twitter">
                <Twitter className="h-6 w-6 stroke-[1.5]" />
              </Link>
              <Link href="#" className="text-muted-foreground/80 hover:text-primary transition-colors" aria-label="GitHub">
                <Github className="h-6 w-6 stroke-[1.5]" />
              </Link>
            </div>
             {/* Newsletter Signup */}
             <div className="mt-8 md:mt-10 w-full max-w-xs"> {/* Adjusted margin */}
               <h4 className="text-md font-semibold mb-3 md:mb-4 text-accent-foreground">Stay Updated</h4> {/* White text */}
               <form className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2"> {/* Stack on small screens */}
                  <Input
                      type="email"
                      placeholder="Your email"
                      className={cn(
                          "flex-grow px-3 py-2 text-sm rounded-md border border-input bg-background/80 text-foreground focus:outline-none focus:ring-2 focus:ring-ring", /* Input uses background color */
                          "placeholder:text-muted-foreground"
                      )}
                      aria-label="Email for newsletter"
                  />
                  <Button
                      type="submit"
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto" /* Primary button */
                  >
                     Sign Up
                  </Button>
               </form>
             </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/30 pt-8 md:pt-10 text-center text-xs md:text-sm text-muted-foreground/70"> {/* Adjusted padding, slightly more muted */}
          &copy; {new Date().getFullYear()} Corporate Compass. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

    