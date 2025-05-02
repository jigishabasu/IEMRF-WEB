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
    <footer className="py-16 md:py-20 mt-24 border-t border-border/30 bg-secondary/30 text-foreground"> {/* Lighter border and background */}
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-center md:text-left"> {/* Increased bottom margin */}
          {/* Column 1: Brand/Logo */}
          <div className="flex flex-col items-center md:items-start md:col-span-1 space-y-4"> {/* Added space-y */}
             <Link href="#home" className="flex items-center space-x-2.5 mb-2 group text-decoration-none">
               <Compass className="h-7 w-7 text-primary transition-transform duration-300 group-hover:rotate-12 stroke-[1.5]" /> {/* Slightly thinner stroke */}
               <span className="text-xl font-semibold text-foreground">Corporate Compass</span>
             </Link>
             <p className="text-base text-muted-foreground max-w-xs">
               Navigating Corporate Excellence.
             </p>
          </div>

           {/* Column 2: Quick Links */}
           <div className="flex flex-col items-center md:items-start md:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-base text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col items-center md:items-start md:col-span-1">
             <h3 className="text-lg font-semibold mb-6 text-foreground">Contact</h3>
             <address className="not-italic space-y-3 text-base text-muted-foreground"> {/* Increased space-y */}
                 <p>123 Business Rd, Suite 400</p>
                 <p>Metropolis, ST 12345</p>
                 <p className="hover:text-primary transition-colors pt-1"> {/* Added padding top */}
                    <a href="mailto:info@corporatecompass.com">info@corporatecompass.com</a>
                 </p>
                 <p className="hover:text-primary transition-colors">
                    <a href="tel:+11234567890">(123) 456-7890</a>
                 </p>
             </address>
          </div>

           {/* Column 4: Social Media & Newsletter */}
          <div className="flex flex-col items-center md:items-start md:col-span-1">
            <h3 className="text-lg font-semibold mb-6 text-foreground">Follow Us</h3>
            <div className="flex space-x-5">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 stroke-[1.5]" /> {/* Slightly thinner stroke */}
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter">
                <Twitter className="h-6 w-6 stroke-[1.5]" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
                <Github className="h-6 w-6 stroke-[1.5]" />
              </Link>
            </div>
             {/* Newsletter Signup */}
             <div className="mt-10 w-full max-w-xs"> {/* Increased top margin */}
               <h4 className="text-md font-semibold mb-4 text-foreground">Stay Updated</h4> {/* Increased margin */}
               <form className="flex space-x-2">
                  <Input
                      type="email"
                      placeholder="Your email"
                      className={cn(
                          "flex-grow px-3 py-2 text-sm rounded-md border border-input bg-background/80 focus:outline-none focus:ring-2 focus:ring-ring",
                          "placeholder:text-muted-foreground"
                      )} // Clean input style
                      aria-label="Email for newsletter"
                  />
                  <Button
                      type="submit"
                      className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors" // Consistent button style
                  >
                     Sign Up
                  </Button>
               </form>
             </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/30 pt-10 text-center text-sm text-muted-foreground"> {/* Lighter border */}
          &copy; {new Date().getFullYear()} Corporate Compass. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
