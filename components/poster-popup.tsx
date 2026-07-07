"use client"

import { useState, useEffect } from "react"
import { X, Newspaper } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const eventTitle = "Bengal E-Summit 2026"
const eventDescription = "Step into the future of innovation, entrepreneurship, and limitless possibilities at Bengal E-Summit 2026 — the flagship entrepreneurial fest of IEM-UEM Kolkata."
const eventHighlights = [
  "Investopia",
  "Pitch Perfect",
  "This is Bizness!!",
  "MindMasters",
  "Start-Up Expo",
  "Chat JPG",
  "Ideathon",
  "Ventureverse",
]

export default function PosterPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasMounted, setHasMounted] = useState(false)

  useEffect(() => {
    setHasMounted(true)
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  if (!hasMounted) return null

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-4">
          <div className="relative w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-red-600 focus:outline-none"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative flex min-h-[320px] items-center justify-center overflow-auto bg-white p-3 sm:p-4 lg:min-h-[560px]">
                <Image
                  src="/IMG-20260624-WA0005.jpg"
                  alt="Bengal E-Summit 2026 poster"
                  width={900}
                  height={1400}
                  className="max-h-[80vh] w-full max-w-full object-contain"
                  priority
                />
              </div>

              <div className="flex flex-col justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 text-white sm:p-8 lg:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-200">Upcoming Event</p>
                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{eventTitle}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">{eventDescription}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {eventHighlights.map((item) => (
                    <span key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-slate-100">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-3 text-sm text-slate-200">
                  <p><span className="font-semibold text-white">Date:</span> 25th & 26th July, 2026</p>
                  <p><span className="font-semibold text-white">Venue:</span> IEM Gurukul Building</p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfzErd4JlmJtATVF4BpXoa5lc5AtwB5KSVeN_v27EL3HNgUWQ/viewform"
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
                  >
                    Apply Now
                  </a>
                  <Link
                    href="/events/bengal-e-summit-2026"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-200"
          aria-label="Open event poster"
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
