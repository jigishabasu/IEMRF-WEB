"use client"

import { useState, useEffect } from "react"
import { X, Newspaper } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function PosterPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  // Show popup on valid load avoiding hydration mismatch
  useEffect(() => {
    setHasMounted(true)
    // Delay slightly for effect or just show immediately on load
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  if (!hasMounted) return null

  return (
    <>
      {/* The Popup Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-[95vw] h-[95vh] md:w-[90vw] md:h-[90vh] bg-transparent flex flex-col items-center justify-center animate-in zoom-in-95 duration-300">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-2 top-2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-red-600 focus:outline-none backdrop-blur-md"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* The Image (Click goes to News) */}
            <Link href="/news" className="block relative w-full h-full" onClick={() => setIsOpen(false)}>
              <Image
                src="/poster-popup.jpg"
                alt="Latest News Poster"
                fill
                className="object-contain rounded-xl shadow-2xl"
                priority
              />
            </Link>
          </div>
        </div>
      )}

      {/* The Floating Action Button (Shows when popup is closed) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-200 animate-in fade-in slide-in-from-bottom-8"
          aria-label="Open News Poster"
        >
          <div className="relative">
            <Newspaper className="h-6 w-6" />
            <span className="absolute -top-2 -right-2 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </div>
        </button>
      )}
    </>
  )
}
