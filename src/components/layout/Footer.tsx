import Link from 'next/link';
import { Compass } from 'lucide-react'; // Import Compass icon

// Re-use or define nav items for the footer
const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Teams', href: '#teams' },
  { label: 'Stakeholders', href: '#stakeholders' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'Contact Us', href: '#contact' },
];


export function Footer() {
  return (
    <footer className="py-10 md:py-16 mt-16 border-t border-border/30 bg-gradient-to-t from-secondary/10 to-background text-foreground"> {/* Changed background, added top margin */}
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10"> {/* Increased gap */}
          {/* Column 1: Brand/Logo */}
          <div className="flex flex-col items-center md:items-start">
             <Link href="#home" className="flex items-center space-x-2.5 mb-4 group"> {/* Increased space */}
               <Compass className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" /> {/* Hover effect */}
               <span className="text-2xl font-bold">Corporate Compass</span> {/* Larger text */}
             </Link>
             <p className="text-base text-muted-foreground text-center md:text-left max-w-xs"> {/* Increased text size, added max-width */}
               Navigating Corporate Excellence.
             </p>
          </div>

           {/* Column 2: Quick Links */}
           <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-5 text-foreground">Quick Links</h3> {/* Increased margin */}
            <ul className="space-y-3"> {/* Increased spacing */}
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-base text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-all duration-200" /* Base text size, hover underline */
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col items-center md:items-start">
             <h3 className="text-lg font-semibold mb-5 text-foreground">Contact</h3> {/* Increased margin */}
             <p className="text-base text-muted-foreground mb-1.5">123 Business Rd.</p>
             <p className="text-base text-muted-foreground mb-1.5">City, State 12345</p>
             <p className="text-base text-muted-foreground mb-1.5 hover:text-primary transition-colors"> {/* Hover effect */}
                <a href="mailto:info@corporatecompass.com">info@corporatecompass.com</a>
             </p>
             <p className="text-base text-muted-foreground hover:text-primary transition-colors"> {/* Hover effect */}
                <a href="tel:+11234567890">(123) 456-7890</a>
             </p>
             {/* Add Social Media Links Here if needed */}
             {/* Example:
             <div className="flex space-x-4 mt-4">
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></Link>
             </div>
             */}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/30 pt-8 text-center text-sm text-muted-foreground"> {/* Increased padding */}
          &copy; {new Date().getFullYear()} Corporate Compass. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
