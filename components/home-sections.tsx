"use client"

import useSWR from "swr"
import { useMemo, useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { InternshipCharts } from "@/components/internship-charts"
import { CountUp } from "@/components/count-up"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel"
import { Volume2, VolumeX } from "lucide-react"
import { solutions } from "@/lib/solutions-data"
import { startups } from "@/lib/startups-data"
import { researchProjects } from "@/lib/research-data"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function HomeInternshipAnalytics() {
  const { data, isLoading } = useSWR("/api/internships", fetcher)
  const [activeTab, setActiveTab] = useState("All")
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null)

  const filteredProjects = useMemo(() => {
    if (!data) return []
    return data.projects.filter((p: any) => {
      if (activeTab === "Summer") return p.season === "Summer" && p.year === 2025
      if (activeTab === "Winter") return p.season === "Winter" && (p.year === 2025 || p.year === 2026)
      return true
    })
  }, [data, activeTab])

  function primaryDomainForProject(p: any) {
    const domainPatterns = [
      { pattern: /\b(ai|machine learning|ml)\b/i, label: "AI/ML" },
      { pattern: /\b(iot|internet of things)\b/i, label: "IoT" },
      { pattern: /\b(fintech|financial)\b/i, label: "FinTech" },
      { pattern: /\b(blockchain|web3|xdc)\b/i, label: "Blockchain" },
      { pattern: /\b(healthcare|healthtech|medical|patient)\b/i, label: "HealthTech" },
      { pattern: /\b(web|website|web development)\b/i, label: "Web" },
      { pattern: /\b(analytics|data science|data)\b/i, label: "Analytics" },
      { pattern: /\b(edtech|education|naac|accreditation)\b/i, label: "EdTech" },
      { pattern: /\b(power|led|lighting|driver)\b/i, label: "Power Electronics" },
      { pattern: /\b(3d|3-d|printing|prototyping)\b/i, label: "3D Printing" },
      { pattern: /\b(brand|store|memorabilia|retail)\b/i, label: "Brand / Retail" },
      { pattern: /\b(product|design|prototype)\b/i, label: "Product Design" },
    ]
    const text = `${p.domain || ""} ${p.title || ""} ${p.description || ""}`
    for (const { pattern, label } of domainPatterns) {
      if (pattern.test(text)) return label
    }
    return "Other"
  }

  const derivedDomainCounts = useMemo(() => {
    const counts = new Map()
    filteredProjects.forEach((p: any) => {
      const d = primaryDomainForProject(p)
      counts.set(d, (counts.get(d) || 0) + 1)
    })
    const arr = Array.from(counts.entries()).map(([domain, interns]) => ({ domain, interns }))
    arr.sort((a, b) => b.interns - a.interns || a.domain.localeCompare(b.domain))
    return arr
  }, [filteredProjects])

  const seasonCounts = useMemo(() => {
    if (!data) return { total: 0, summer: 0, winter: 0 }
    return {
      total: data.projects.length,
      summer: data.projects.filter((p: any) => p.season === "Summer").length,
      winter: data.projects.filter((p: any) => p.season === "Winter").length,
    }
  }, [data])

  if (isLoading || !data) return <div className="animate-pulse h-96 bg-gray-100 rounded-lg mx-auto max-w-6xl mt-12"></div>

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-pretty text-3xl font-bold text-gray-900 mb-2">Internship Analytics</h2>
        <p className="text-gray-600">Track our internship program's scale, domains, and impact.</p>
      </div>

      <div className="mt-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex flex-wrap gap-2" role="tablist">
            <button
              onClick={() => { setActiveTab('All'); setSelectedDomain(null) }}
              className={`px-4 py-2 rounded-full text-sm font-medium ${activeTab === 'All' ? 'border-2 border-gray-900 bg-white font-semibold shadow-sm' : 'text-gray-600 bg-gray-100'}`}
            >
              All
            </button>
            <button
              onClick={() => { setActiveTab('Summer'); setSelectedDomain(null) }}
              className={`px-4 py-2 rounded-full text-sm font-medium ${activeTab === 'Summer' ? 'border-2 border-gray-900 bg-white font-semibold shadow-sm' : 'text-gray-600 bg-gray-100'}`}
            >
              Summer Internship 2025
            </button>
            <button
              onClick={() => { setActiveTab('Winter'); setSelectedDomain(null) }}
              className={`px-4 py-2 rounded-full text-sm font-medium ${activeTab === 'Winter' ? 'border-2 border-emerald-500 bg-white font-semibold shadow-sm ring-2 ring-emerald-200 animate-[pulse_1.4s_ease-in-out_infinite]' : 'text-gray-600 bg-gray-100'}`}
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden />
                <span>Winter Internship 2025–26</span>
              </span>
            </button>
          </div>
          <div className="md:ml-auto text-sm text-gray-600">
            {activeTab === 'All' ? `${seasonCounts.total} projects` : activeTab === 'Summer' ? `${seasonCounts.summer} projects` : `${seasonCounts.winter} projects`}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <InternshipCharts
          domainCounts={derivedDomainCounts}
          ongoingCount={filteredProjects.filter((p: any) => p.status === 'ongoing').length}
          completedCount={filteredProjects.filter((p: any) => p.status === 'completed').length}
          selectedDomain={selectedDomain}
          onSelectDomain={(d: any) => setSelectedDomain(d)}
        />
      </div>

      <div className="mt-8 text-center">
        <Link href="/internship" className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200 font-medium">
          Know More
        </Link>
      </div>
    </div>
  )
}

function VideoSlide({ src, isActive, isVisible, isMuted, onEnded }: { src: string; isActive: boolean; isVisible: boolean; isMuted: boolean; onEnded: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = isMuted

    if (isActive && isVisible) {
      if (video.currentTime === 0 || video.paused) {
        const playPromise = video.play()
        if (playPromise !== undefined) {
          playPromise.catch(() => {})
        }
      }
    } else {
      video.pause()
    }
  }, [isActive, isVisible, isMuted])

  useEffect(() => {
    if (!isActive || !isVisible) return
    const interval = setInterval(() => {
      if (videoRef.current && videoRef.current.ended) {
        onEnded()
      }
    }, 500)
    return () => clearInterval(interval)
  }, [isActive, isVisible, onEnded])

  return (
    <video
      ref={videoRef}
      src={src}
      className="w-full h-full object-contain bg-black"
      muted={isMuted}
      playsInline
      preload="auto"
      onEnded={onEnded}
    />
  )
}

function CarouselAutoplay({ mediaList }: { mediaList: string[] }) {
  const [api, setApi] = useState<CarouselApi>()
  useEffect(() => {
    if (!api) return
    const interval = setInterval(() => {
      api.scrollNext()
    }, 3000)
    return () => clearInterval(interval)
  }, [api])
  
  return (
    <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="w-full h-full absolute inset-0">
      <CarouselContent className="h-full -mt-0">
        {mediaList.map((src: string, idx: number) => (
          <CarouselItem key={idx} className="h-full min-h-full pt-0 basis-[100%] flex items-center justify-center bg-gray-50">
            <img src={src} alt="" className="w-full h-full object-contain p-4" />
          </CarouselItem>
        ))}
      </CarouselContent>
      {mediaList.length > 1 && (
        <>
          <CarouselPrevious className="absolute left-2 bg-white/80 border-none shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
          <CarouselNext className="absolute right-2 bg-white/80 border-none shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
        </>
      )}
    </Carousel>
  )
}

export function HomeHorizontalItem({ item }: { item: any }) {
  const [videoApi, setVideoApi] = useState<CarouselApi>()
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const [logoAnimated, setLogoAnimated] = useState(false)
  
  useEffect(() => {
    setLogoAnimated(true)
  }, [])

  useEffect(() => {
    const node = containerRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, { threshold: 0.3 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!videoApi) return
    const onSelect = () => setCurrentVideoIndex(videoApi.selectedScrollSnap())
    onSelect()
    videoApi.on("select", onSelect)
  }, [videoApi])

  const media = item.videos && item.videos.length > 0 ? item.videos : item.displayMedia && item.displayMedia.length > 0 ? item.displayMedia : item.gallery && item.gallery.length > 0 ? item.gallery : item.image || []
  const hasVideo = item.videos && item.videos.length > 0
  const mediaList = Array.isArray(media) ? media : [media]

  return (
    <div className="grid gap-8 lg:grid-cols-12 md:items-center lg:items-stretch bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 p-6 transition-all hover:shadow-lg">
      <div ref={containerRef} className="relative w-full overflow-hidden rounded-xl bg-gray-100 h-64 md:h-80 lg:h-auto lg:h-full lg:col-span-6 group shadow-inner">
        {hasVideo ? (
          <>
            <Carousel setApi={setVideoApi} orientation="horizontal" opts={{ loop: true, align: "start" }} className="w-full h-full absolute inset-0">
              <CarouselContent className="h-full -mt-0">
                {mediaList.map((src: string, idx: number) => (
                  <CarouselItem key={idx} className="h-full min-h-full pt-0 basis-[100%] flex items-center justify-center bg-black">
                    <VideoSlide
                      src={src}
                      isActive={currentVideoIndex === idx}
                      isVisible={isVisible}
                      isMuted={isMuted}
                      onEnded={() => videoApi?.scrollNext()}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
            <button onClick={() => setIsMuted(!isMuted)} className="absolute bottom-4 right-4 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full backdrop-blur-md transition-all z-10 opacity-0 group-hover:opacity-100">
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </>
        ) : mediaList.length > 0 ? (
          <CarouselAutoplay mediaList={mediaList} />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl text-gray-300">No Media</div>
        )}
      </div>

      <div className="space-y-4 lg:col-span-6 py-4 flex flex-col justify-center">
        {item.logo && (
          <img 
             src={Array.isArray(item.logo) ? item.logo[0] : item.logo} 
             alt={`${item.name} logo`} 
             className={`h-16 w-auto object-contain rounded-lg border p-1 shadow-sm transition-opacity duration-1000 ${logoAnimated && item.id === 'chrysalis-smart-souvenir-series' ? 'animate-logo-reveal' : ''}`}
          />
        )}
        <div className="flex flex-wrap gap-2">
          {item.category && <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">{item.category}</Badge>}
        </div>
        <h3 className="text-2xl font-bold leading-tight md:text-3xl text-gray-900">{item.name || item.title}</h3>
        <p className="text-gray-600 leading-relaxed max-h-40 overflow-hidden overflow-ellipsis">{item.overview || item.description}</p>
        
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {item.tags.slice(0, 4).map((tag: string) => (
              <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600">{tag}</Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function HomeSolutions() {
  const meetsync = solutions.find(s => s.id === "room-booking-system")

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-pretty text-3xl font-bold text-gray-900 mb-2">Our Solutions</h2>
        <p className="text-gray-600">Innovative enterprise tools crafted by IEMRF.</p>
      </div>

      <div className="space-y-8">
        {meetsync && <HomeHorizontalItem item={{...meetsync, displayMedia: meetsync.videos || meetsync.gallery}} />}
      </div>

      <div className="mt-8 text-center">
        <Link href="/solutions" className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200 font-medium">
          View More Solutions
        </Link>
      </div>
    </div>
  )
}

function AutoScrollingSection({ children }: { children: React.ReactNode }) {
  const [api, setApi] = useState<CarouselApi>()
  useEffect(() => {
    if (!api) return
    const interval = setInterval(() => {
      api.scrollNext()
    }, 6000)
    return () => clearInterval(interval)
  }, [api])

  return (
    <Carousel setApi={setApi} opts={{ loop: true, align: "start" }} className="w-full relative mt-8">
      <CarouselContent>
        {Array.isArray(children) ? children.map((child, i) => (
          <CarouselItem key={i} className="basis-full">
            {child}
          </CarouselItem>
        )) : (
          <CarouselItem className="basis-full">
            {children}
          </CarouselItem>
        )}
      </CarouselContent>
      <CarouselPrevious className="absolute -left-2 md:-left-6 border-none shadow-md" />
      <CarouselNext className="absolute -right-2 md:-right-6 border-none shadow-md" />
    </Carousel>
  )
}

export function HomeStartups() {
  const selectedIds = ["chrysalis-smart-souvenir-series", "iem-brand-store-incubator"]
  const selectedStartups = selectedIds.map(id => startups.find(s => s.id === id)).filter(Boolean)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 bg-gray-50 rounded-3xl my-8">
      <div className="text-center mb-10">
        <h2 className="text-pretty text-3xl font-bold text-gray-900 mb-2">Our Startups</h2>
        <p className="text-gray-600">Explore the disruptive startups nurtured at IEMRF.</p>
      </div>

      <AutoScrollingSection>
        {selectedStartups.map(s => (
          <HomeHorizontalItem key={s?.id} item={{...s, category: s?.status === 'ongoing' ? 'Ongoing' : 'Established', videos: [], displayMedia: s?.displayMedia || (s?.posterUrl ? [s.posterUrl] : [])}} />
        ))}
      </AutoScrollingSection>

      <div className="mt-8 text-center">
        <Link href="/startups" className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200 font-medium">
          View More Startups
        </Link>
      </div>
    </div>
  )
}

export function HomeInnovations() {
  const selectedIds = ["rp-001", "rp-002", "rp-005"] 
  const selectedProjects = selectedIds.map(id => researchProjects.find(p => p.id === id)).filter(Boolean)

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="text-center mb-10">
        <h2 className="text-pretty text-3xl font-bold text-gray-900 mb-2">Products & Innovations</h2>
        <p className="text-gray-600">Discover active investigations, completed studies, and products.</p>
      </div>

      <AutoScrollingSection>
        {selectedProjects.map(p => {
           let visualUrls: string[] = []
           if (p?.visuals) {
              visualUrls = p.visuals.map(v => v.src)
           } else if (p?.image) {
              visualUrls = [p.image]
           }
           
           // Extract video if ends with mp4
           let videos = visualUrls.filter(u => u.endsWith('.mp4'))
           let images = visualUrls.filter(u => !u.endsWith('.mp4'))
           
           return <HomeHorizontalItem key={p?.id} item={{...p, category: p?.area.split(',')[0], videos: videos, displayMedia: images}} />
        })}
      </AutoScrollingSection>

      <div className="mt-8 text-center">
        <Link href="/research" className="inline-flex items-center px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors duration-200 font-medium">
          View More Innovations
        </Link>
      </div>
    </div>
  )
}
