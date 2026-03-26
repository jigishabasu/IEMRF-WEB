"use client"

import Image from "next/image"
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-gray-900 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Centered Logo and Description */}
        <div className="text-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center"
            aria-label="IEM Research Foundation - Home"
          >
            <Image
              src="/logo.png"
              alt="IEM Research Foundation Logo"
              width={120}
              height={40}
              priority
            />
          </Link>
          <p className="mt-3 text-sm leading-6 text-gray-300 max-w-2xl mx-auto">
            Fostering innovation, and entrepreneurship
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-8 text-left">
          {/* Explore section */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/programs" className="text-gray-300 hover:text-white transition-colors duration-200 block">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/startups" className="text-gray-300 hover:text-white transition-colors duration-200 block">
                  Startups
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-gray-300 hover:text-white transition-colors duration-200 block">
                  Partners
                </Link>
              </li>
              <li>
                <Link href="/mentorship" className="text-gray-300 hover:text-white transition-colors duration-200 block">
                  Mentorship
                </Link>
              </li>
              <li>
                <Link href="/internship" className="text-gray-300 hover:text-white transition-colors duration-200 block">
                  Internships
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-gray-300 hover:text-white transition-colors duration-200 block">
                  IEM Solutions
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-300 hover:text-white transition-colors duration-200 block">
                  News
                </Link>
              </li>
            </ul>
          </div>

          {/* Offices section */}
          <div className="lg:col-span-7">
            <h4 className="text-white font-semibold text-lg mb-6 text-center">Our Offices</h4>
            <div className="space-y-6 text-sm">
              <a href="https://maps.google.com/?q=IEM+Research+Foundation+120+Webel+SDF+Building+Sector-V+Kolkata" target="_blank" rel="noopener noreferrer" className="block text-gray-300 hover:text-white transition-colors">
                <strong className="block text-white font-medium mb-1 border-l-2 border-emerald-500 pl-2">Registered Office</strong>
                <span className="block pl-2.5 max-w-2xl leading-relaxed">IEM Research Foundation (IEMRF), Ground Floor, 120 Webel SDF Building, Sector-V, Kolkata, Salt lake Electronic Complex, Bidhannagar, North 24 Parganas, West Bengal, 700091</span>
              </a>
              
              <a href="https://maps.google.com/?q=Software+Technology+Park+of+India+Sector+V+Kolkata" target="_blank" rel="noopener noreferrer" className="block text-gray-300 hover:text-white transition-colors">
                <strong className="block text-white font-medium mb-1 border-l-2 border-blue-500 pl-2">IEMRF Experience Centre</strong>
                <span className="block pl-2.5 max-w-2xl leading-relaxed">Software Technology Park of India (STPI), 5th floor, Plot - 5/1, Block- DP, Sector-V, Salt lake city, Kolkata - 700091, West Bengal, India</span>
              </a>

              <a href="https://maps.google.com/?q=IIT+Kharagpur+Research+Park+Newtown+Kolkata" target="_blank" rel="noopener noreferrer" className="block text-gray-300 hover:text-white transition-colors">
                <strong className="block text-white font-medium mb-1 border-l-2 border-purple-500 pl-2">IIT IEMRF DeepTech CoE</strong>
                <span className="block pl-2.5 max-w-2xl leading-relaxed">IIT Kharagpur Research Park, 2nd floor, room no 301, 302, plot no: IIIB-12, Category Bulk Land, Action Area-III, Newtown, Kolkata - 700160</span>
              </a>
            </div>
          </div>

          {/* Contact section */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-lg mb-6">Contact</h4>
            <p className="text-sm leading-6 text-gray-300 mb-6">
              Have an idea or want to collaborate? We'd love to hear from you.
            </p>
            <Link
              href="/contact"
              className="inline-block rounded-lg bg-emerald-500 px-6 py-3 text-white hover:bg-emerald-600 transition-colors duration-200 font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Bottom line */}
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} IEM Research Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
