"use client"

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Play, ExternalLink, Users, ArrowLeft } from "lucide-react"
import { findPersonByName } from "@/lib/people"
import { getProjectDownloadUrl } from "@/lib/downloads"
import DownloadButton from "@/components/download-button"
import Link from "next/link"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type Startup = {
  id: string
  name: string
  status: "ongoing" | "established"
  tagline?: string
  overview: string
  Vision: string
  goal: string
  productOverview: string
  products?: Array<
    | string
    | {
        title: string
        subtitle?: string
        description: string
      }
  >
  deliverables?: string[]
  mentor: string | string[]
  lead: string | string[]
  techSupport?: string | string[]
  teamMembers: string[]
  tags: string[]
  progress?: number
  demoUrl?: string
  videoUrl?: string
  posterUrl?: string
  displayMedia?: string[]
  detailsPath?: string
  logo?: string | string[]
  updatedAt: string
}

// Auto-scrolling images component
function AutoScrollingImages({ images, paused = false, currentIndex: externalIndex, onIndexChange }: { images: string[]; paused?: boolean; currentIndex?: number; onIndexChange?: (index: number) => void }) {
  const [internalIndex, setInternalIndex] = useState(0)
  const currentIndex = externalIndex !== undefined ? externalIndex : internalIndex

  useEffect(() => {
    if (images.length <= 1 || paused) return

    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % images.length
      if (onIndexChange) {
        onIndexChange(nextIndex)
      } else {
        setInternalIndex(nextIndex)
      }
    }, 3000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [images.length, paused, currentIndex, onIndexChange])

  if (images.length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-100">
        <p className="text-gray-500">No images available</p>
      </div>
    )
  }

  return (
    <div className="relative h-full overflow-hidden">
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`Image ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-scale-down transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onError={(e) => {
            // Hide broken images
            e.currentTarget.style.display = 'none'
          }}
        />
      ))}
      
      {/* Image indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {images.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors duration-300 cursor-pointer ${
                index === currentIndex ? 'bg-white shadow-lg' : 'bg-white/50'
              }`}
              onClick={() => onIndexChange && onIndexChange(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function renderRichText(text: string) {
  const lines = text.split(/\r?\n/)
  const elements: React.ReactNode[] = []
  let listItems: string[] = []

  const flushList = () => {
    if (listItems.length === 0) return
    elements.push(
      <ul key={elements.length} className="list-disc pl-6 space-y-1">
        {listItems.map((item, idx) => (
          <li key={idx} className="text-gray-700 leading-relaxed text-lg">
            {item.split("**").map((part, i) =>
              i % 2 === 1 ? (
                <strong key={i} className="font-semibold">
                  {part}
                </strong>
              ) : (
                part
              ),
            )}
          </li>
        ))}
      </ul>,
    )
    listItems = []
  }

  lines.forEach((line) => {
    const trimmed = line.trim()
    if (trimmed.startsWith("- ")) {
      listItems.push(trimmed.substring(2))
      return
    }

    flushList()

    if (!trimmed) {
      elements.push(<div key={elements.length} className="py-1" />)
      return
    }

    elements.push(
      <p key={elements.length} className="text-gray-700 leading-relaxed text-lg">
        {trimmed.split("**").map((part, i) =>
          i % 2 === 1 ? (
            <strong key={i} className="font-semibold">
              {part}
            </strong>
          ) : (
            part
          ),
        )}
      </p>,
    )
  })

  flushList()

  return <>{elements}</>
}

export default function StartupDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [startup, setStartup] = useState<Startup | null>(null)
  const [loading, setLoading] = useState(true)
  const [logoAnimated, setLogoAnimated] = useState(false)
  const [logoIndex, setLogoIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [displayIndex, setDisplayIndex] = useState(0)

  const productImageMap: Record<string, number> = {
    "Insulated Water Bottles": 0,
    "Ceramic Mugs": 3,
    "Branded Pens": 4,
    "Keychains": 5,
    "T-Shirts": 6,
    "Custom Giftware": 2,
    "Alumni Gift Boxes": 7,
    "Collector's Edition Items": 8,
    "Event Souvenirs": 11,
  }

  // Resume autoscrolling after 10 seconds when paused
  useEffect(() => {
    if (!isPaused) return
    const timer = setTimeout(() => {
      setIsPaused(false)
    }, 10000)
    return () => clearTimeout(timer)
  }, [isPaused])

  useEffect(() => {
    const fetchStartup = async () => {
      try {
        const response = await fetch(`/api/startups/${id}`)
        if (response.ok) {
          const data = await response.json()
          setStartup(data.startup)
        }
      } catch (error) {
        console.error("Failed to fetch startup:", error)
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchStartup()
    }
  }, [id])

  // Trigger logo animation when startup loads
  useEffect(() => {
    if (startup && startup.logo) {
      // Wait a bit longer to ensure image is loaded
      const timer = setTimeout(() => {
        setLogoAnimated(true)
      }, 1000) // Increased delay
      return () => clearTimeout(timer)
    }
  }, [startup])

  const logos = Array.isArray(startup?.logo) ? startup.logo : startup?.logo ? [startup.logo] : []

  // Cycle through logos if multiple
  useEffect(() => {
    if (logos.length <= 1) return
    const interval = setInterval(() => {
      setLogoIndex((i) => (i + 1) % logos.length)
    }, 2000) // Change logo every 2 seconds
    return () => clearInterval(interval)
  }, [logos.length])

  if (loading) {
    return (
      <main className="min-h-screen">
        <SiteHeader />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading startup details...</p>
          </div>
        </div>
        <SiteFooter />
      </main>
    )
  }

  if (!startup) {
    return (
      <main className="min-h-screen">
        <SiteHeader />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Startup Not Found</h1>
            <p className="text-muted-foreground mb-4">The startup you're looking for doesn't exist.</p>
            <Link href="/startups">
              <Button>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Startups
              </Button>
            </Link>
          </div>
        </div>
        <SiteFooter />
      </main>
    )
  }

  const isOngoing = startup.status === "ongoing"
  const statusColor = isOngoing ? "bg-blue-600 text-white" : "bg-emerald-600 text-white"
  const resolvedMentor = findPersonByName(Array.isArray(startup.mentor) ? startup.mentor[0] : startup.mentor)
  const resolvedLead = findPersonByName(Array.isArray(startup.lead) ? startup.lead[0] : startup.lead)

  return (
    <main className="min-h-screen" onClick={() => setIsPaused(false)}>
      <SiteHeader />
      <div className="bg-blue-700 text-white">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <Link href="/startups">
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Startups
            </Button>
          </Link>
          <h1 className="text-3xl font-semibold">{startup.name}</h1>
          <div className="flex items-center gap-2 mt-2 mb-4">
            <Badge className={statusColor}>
              {isOngoing ? "Ongoing" : "Established"}
            </Badge>
            <span className="text-sm opacity-90">
              Updated {new Date(startup.updatedAt).toLocaleDateString()}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {startup.mentor && (
              <div className="flex items-center gap-3 bg-white/10 rounded-lg px-3 py-2">
                <div className="flex-1">
                  <p className="text-xs opacity-75 font-medium">Mentor</p>
                  <p className="text-sm font-semibold">
                    {Array.isArray(startup.mentor)
                      ? startup.mentor.join(", ")
                      : startup.mentor}
                  </p>
                </div>
              </div>
            )}
            <div className="space-y-2">
              {startup.lead && (
                <div className="flex items-center gap-3 bg-white/10 rounded-lg px-3 py-2">
                  <div className="flex-1">
                    <p className="text-xs opacity-75 font-medium">Lead</p>
                    <p className="text-sm font-semibold">
                      {Array.isArray(startup.lead)
                        ? startup.lead.join(", ")
                        : startup.lead}
                    </p>
                  </div>
                </div>
              )}
              {startup.techSupport && (
                <div className="flex items-center gap-3 bg-white/10 rounded-lg px-3 py-2">
                  <div className="flex-1">
                    <p className="text-xs opacity-75 font-medium">Tech Support & Facilitator</p>
                    <p className="text-sm font-semibold">
                      {Array.isArray(startup.techSupport)
                        ? startup.techSupport.join(", ")
                        : startup.techSupport}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Content */}
          <div className="space-y-8">
            {/* Project Name Heading */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                {logos.length > 0 && (
                  <img
                    src={logos[logoIndex]}
                    alt={`${startup.name} logo`}
                    className={cn(
                      "object-contain rounded-lg shadow-lg bg-white p-3 flex-shrink-0 transition-opacity duration-500",
                      logoAnimated ? 'animate-logo-reveal' : '',
                      "w-24 h-24"
                    )}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                )}
                <h2 className="text-4xl font-bold text-gray-900 leading-tight">
                  {startup.name}
                </h2>
              </div>
              
              {/* Product Tagline */}
              {startup.tagline && (
                <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                  <p className="text-xl font-medium text-blue-700 italic leading-relaxed text-center">
                    "{startup.tagline}"
                  </p>
                </div>
              )}
              
              {/* Tags without "Tags" label */}
              <div className="flex flex-wrap gap-3 mb-6">
                {startup.tags.map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="secondary" 
                    className="px-4 py-2 text-sm font-medium bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Project Content */}
            <div className="space-y-8">
              {/* Key Sections - overview, vision, goal, product overview */}
              <div className="space-y-6">
                {[
                  {
                    key: "overview",
                    title: "Overview",
                    content: startup.overview,
                    accent: "from-blue-50 to-blue-100",
                    border: "border-blue-200",
                    icon: "info",
                  },
                  {
                    key: "vision",
                    title: "Vision",
                    content: startup.Vision,
                    accent: "from-purple-50 to-purple-100",
                    border: "border-purple-200",
                    icon: "eye",
                  },
                  {
                    key: "goal",
                    title: "Goal",
                    content: startup.goal,
                    accent: "from-emerald-50 to-emerald-100",
                    border: "border-emerald-200",
                    icon: "target",
                  },
                  {
                    key: "productOverview",
                    title: "Product Overview",
                    content: startup.productOverview,
                    accent: "from-indigo-50 to-indigo-100",
                    border: "border-indigo-200",
                    icon: "cube",
                  },
                ]
                  .filter((section) => section.content)
                  .map((section) => (
                    <div
                      key={section.key}
                      className={`relative overflow-hidden rounded-2xl border ${section.border} bg-gradient-to-r ${section.accent} shadow-sm`}
                    >
                      <div className="relative p-7">
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-gray-800 shadow-sm">
                            <span className="text-lg font-semibold">
                              {section.icon === "info"
                                ? "i"
                                : section.icon === "eye"
                                ? "👁"
                                : section.icon === "target"
                                ? "🎯"
                                : "🔷"}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-2xl font-semibold text-gray-900">{section.title}</h3>
                            <div className="mt-3 prose prose-lg max-w-none text-gray-800">
                              {renderRichText(section.content)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Products */}
              {startup.products && startup.products.length > 0 && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Products</h3>
                  <div className="space-y-5">
                    {startup.products.map((product, idx) => {
                      const isObject = typeof product !== "string"
                      const title = isObject ? product.title : product
                      const subtitle = isObject ? product.subtitle : undefined
                      const description = isObject ? product.description : undefined

                      return (
                        <div
                          key={idx}
                          className="flex flex-col gap-2 rounded-xl border border-green-200 bg-white/70 p-5 shadow-sm cursor-pointer hover:bg-white/90 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation()
                            const imgIdx = productImageMap[title]
                            if (imgIdx !== undefined) {
                              setDisplayIndex(imgIdx)
                              setIsPaused(true)
                            }
                          }}
                        >
                          <div className="flex items-start gap-3">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-600 text-white text-sm font-semibold flex-shrink-0">
                              {idx + 1}
                            </span>
                            <div>
                              <p className="text-lg font-semibold text-gray-800">{title}</p>
                              {subtitle && (
                                <p className="text-sm text-green-800/90">{subtitle}</p>
                              )}
                            </div>
                          </div>
                          {description && (
                            <p className="text-gray-700 leading-relaxed text-base">{description}</p>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Deliverables */}
              {startup.deliverables && startup.deliverables.length > 0 && (
                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-6 rounded-xl border border-purple-200">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Deliverables</h3>
                  <p className="text-gray-700 leading-relaxed text-lg mb-4">
                    The project focuses on creating:
                  </p>
                  <ul className="space-y-3">
                    {startup.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-600 text-white text-sm font-semibold flex-shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span className="text-gray-700 text-lg">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Team Section */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-xl border border-orange-200">
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Team</h3>
                <div className="space-y-4">
                  {resolvedMentor && (
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={resolvedMentor.image} alt={resolvedMentor.name} />
                        <AvatarFallback>{resolvedMentor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{resolvedMentor.name}</p>
                        <p className="text-sm text-gray-600">Mentor</p>
                      </div>
                    </div>
                  )}
                  {resolvedLead && (
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={resolvedLead.image} alt={resolvedLead.name} />
                        <AvatarFallback>{resolvedLead.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{resolvedLead.name}</p>
                        <p className="text-sm text-gray-600">Lead</p>
                      </div>
                    </div>
                  )}
                  {startup.teamMembers && startup.teamMembers.length > 0 && startup.teamMembers[0] !== "**" && (
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Team Members:</p>
                      <div className="flex flex-wrap gap-2">
                        {startup.teamMembers.map((member, idx) => (
                          <Badge key={idx} variant="outline" className="text-sm">
                            {member}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress for ongoing startups */}
              {isOngoing && startup.progress !== undefined && (
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Progress</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Completion</span>
                      <span>{startup.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${startup.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-4">
                {startup.videoUrl && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full flex items-center gap-2 h-12 text-base font-medium border-2 hover:bg-blue-50 hover:border-blue-300 transition-colors"
                      >
                        <Play className="h-5 w-5" />
                        {isOngoing ? "Watch Preview" : "Watch Demo"}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-4xl">
                      <DialogHeader>
                        <DialogTitle>{startup.name}</DialogTitle>
                        <DialogDescription>
                          {isOngoing ? "Preview" : "Product demo"} video
                        </DialogDescription>
                      </DialogHeader>
                      <div className="mt-4">
                        <video
                          controls
                          autoPlay
                          playsInline
                          preload="auto"
                          poster={startup.posterUrl}
                          className="w-full h-auto rounded-lg shadow-lg"
                        >
                          <source src={startup.videoUrl} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}

                {startup.demoUrl && (
                  <a
                    href={startup.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <Button
                      variant="outline"
                      className="w-full flex items-center gap-2 h-12 text-base font-medium border-2 hover:bg-green-50 hover:border-green-300 transition-colors"
                    >
                      <ExternalLink className="h-5 w-5" />
                      View Live Demo
                    </Button>
                  </a>
                )}

                <DownloadButton href={startup.detailsPath || getProjectDownloadUrl("startup", startup.id)} />
              </div>
            </div>
          </div>

          {/* Right Column: Auto-scrolling Images */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="relative h-96 lg:h-[600px] overflow-hidden">
                {startup.displayMedia && startup.displayMedia.length > 0 ? (
                  <AutoScrollingImages 
                    images={startup.displayMedia} 
                    paused={isPaused} 
                    currentIndex={displayIndex} 
                    onIndexChange={setDisplayIndex} 
                  />
                ) : startup.videoUrl ? (
                  <div className="h-full flex items-center justify-center bg-gray-900">
                    <video
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      poster={startup.posterUrl}
                      className="w-full h-full object-cover"
                    >
                      <source src={startup.videoUrl} type="video/mp4" />
                    </video>
                  </div>
                ) : (
                  <AutoScrollingImages 
                    images={[
                      `/startups/${startup.id}.jpg`,
                      `/startups/${startup.id}-demo.jpg`,
                      `/startups/${startup.id}-team.jpg`
                    ].filter(img => img)} 
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
