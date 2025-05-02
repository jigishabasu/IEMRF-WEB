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
    <footer className="py-8 md:py-12 border-t bg-card text-card-foreground">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Brand/Logo */}
          <div className="flex flex-col items-center md:items-start">
             <Link href="#home" className="flex items-center space-x-2 mb-4">
               <Compass className="h-8 w-8 text-primary" />
               <span className="text-xl font-bold">Corporate Compass</span>
             </Link>
             <p className="text-sm text-muted-foreground text-center md:text-left">
               Navigating Corporate Excellence.
             </p>
          </div>

           {/* Column 2: Quick Links */}
           <div className="flex flex-col items-center md:items-start">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info (Placeholder) */}
          <div className="flex flex-col items-center md:items-start">
             <h3 className="text-lg font-semibold mb-4">Contact</h3>
             <p className="text-sm text-muted-foreground mb-1">123 Business Rd.</p>
             <p className="text-sm text-muted-foreground mb-1">City, State 12345</p>
             <p className="text-sm text-muted-foreground mb-1">Email: info@corporatecompass.com</p>
             <p className="text-sm text-muted-foreground">Phone: (123) 456-7890</p>
             {/* Add Social Media Links Here if needed */}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Corporate Compass. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
