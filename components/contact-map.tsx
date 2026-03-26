"use client"

import { useState } from "react"
import { MapPin, Copy, Check, Navigation, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { OFFICES } from "@/lib/offices"

export function ContactMap() {
  const [copied, setCopied] = useState(false)
  const [activeOffice, setActiveOffice] = useState(OFFICES[0])
  const { toast } = useToast()

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(activeOffice.address)
      setCopied(true)
      toast({
        title: "Address copied!",
        description: "The address has been copied to your clipboard.",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Unable to copy address to clipboard.",
      })
    }
  }

  const handleDirections = () => {
    const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeOffice.mapQuery)}`
    window.open(googleMapsUrl, "_blank")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Building2 className="h-5 w-5 text-blue-700" />
        <h3 className="text-lg font-semibold text-gray-900">Our Offices</h3>
      </div>

      {/* Office Selection List */}
      <div className="grid gap-3 sm:grid-cols-1 md:grid-cols-1">
        {OFFICES.map((office) => (
          <button
            key={office.id}
            onClick={() => setActiveOffice(office)}
            className={`text-left p-4 rounded-xl border transition-all ${
              activeOffice.id === office.id
                ? "border-blue-500 bg-blue-50/50 shadow-sm ring-1 ring-blue-500"
                : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
            }`}
          >
            <div className="font-semibold text-gray-900 flex items-center justify-between">
              {office.title}
              {activeOffice.id === office.id && (
                <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              )}
            </div>
            <div className="text-sm font-medium text-blue-900 mt-1">{office.name}</div>
            <div className="text-sm text-gray-600 mt-1.5 leading-relaxed bg-transparent">{office.address}</div>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-4 pt-2">
        <MapPin className="h-5 w-5 text-emerald-600" />
        <h3 className="text-lg font-semibold text-gray-900">Map View</h3>
      </div>

      {/* Interactive Map */}
      <div 
        className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm group cursor-pointer"
        onClick={handleDirections}
      >
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none z-10">
          <div className="bg-white px-4 py-2 rounded-full shadow-lg font-medium text-blue-700 flex items-center gap-2">
            <Navigation className="h-4 w-4" /> Open in Google Maps
          </div>
        </div>
        
        <iframe
          src={`https://maps.google.com/maps?q=${encodeURIComponent(activeOffice.mapQuery)}&output=embed`}
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`${activeOffice.title} Location`}
          className="w-full pointer-events-none"
        />
      </div>

      {/* Address Information & Actions */}
      <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <h4 className="font-medium text-gray-900 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-600" /> Current Selection
            </h4>
            <p className="text-sm text-gray-600 mt-1 font-medium">{activeOffice.title}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyAddress}
              className="flex items-center gap-2 bg-transparent"
            >
              {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied!" : "Copy Address"}
            </Button>

            <Button
              size="sm"
              onClick={handleDirections}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
