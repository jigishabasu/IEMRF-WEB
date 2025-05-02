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
  { label: 'Contact', href: '#contact' }, // Use consistent label
];


export function Footer() {
  return (
    <footer className="py-16 md:py-20 mt-24 border-t border-border/50 bg-secondary text-foreground"> {/* Use secondary bg, increased padding */}
      <div className="container mx-auto max-w-7xl px-4 md:px-6"> {/* Consistent container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"> {/* Increased gaps */}
          {/* Column 1: Brand/Logo */}
          <div className="flex flex-col items-center md:items-start">
             <Link href="#home" className="flex items-center space-x-2.5 mb-5 group text-decoration-none"> {/* Increased margin */}
               <Compass className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" /> {/* Consistent size */}
               <span className="text-xl font-semibold text-foreground">Corporate Compass</span> {/* Consistent styling */}
             </Link>
             <p className="text-base text-muted-foreground text-center md:text-left max-w-xs">
               Navigating Corporate Excellence.
             </p>
          </div>

           {/* Column 2: Quick Links */}
           <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-6 text-foreground">Quick Links</h3> {/* Increased margin */}
            <ul className="space-y-3"> {/* Increased spacing */}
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
          <div className="flex flex-col items-center md:items-start">
             <h3 className="text-lg font-semibold mb-6 text-foreground">Contact</h3> {/* Increased margin */}
             <address className="not-italic space-y-2.5 text-base text-muted-foreground"> {/* Use address tag, adjusted spacing */}
                 <p>123 Business Rd.</p>
                 <p>City, State 12345</p>
                 <p className="hover:text-primary transition-colors">
                    <a href="mailto:info@corporatecompass.com">info@corporatecompass.com</a>
                 </p>
                 <p className="hover:text-primary transition-colors">
                    <a href="tel:+11234567890">(123) 456-7890</a>
                 </p>
             </address>
             {/* Add Social Media Links Here if needed */}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border/50 pt-10 text-center text-sm text-muted-foreground"> {/* Increased padding */}
          &copy; {new Date().getFullYear()} Corporate Compass. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
