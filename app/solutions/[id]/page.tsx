"use client"

import { solutions } from "@/lib/solutions-data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Download, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { CheckCircle2, Zap, Target, LineChart, Layers } from "lucide-react"
import React, { useEffect, useState, useRef } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi
} from "@/components/ui/carousel"
import { Volume2, VolumeX } from "lucide-react"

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
      className="w-full h-full object-contain"
      muted={isMuted}
      playsInline
      preload="auto"
      onEnded={onEnded}
    />
  )
}

type Props = {
  params: { id: string }
}

export default function SolutionDetailPage({ params }: Props) {
  const solution = solutions.find((s) => s.id === params.id)
  const [api, setApi] = useState<CarouselApi>()
  const [videoApi, setVideoApi] = useState<CarouselApi>()
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  
  const [isVisible, setIsVisible] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [audioError, setAudioError] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Scroll visibility observer
  useEffect(() => {
    const node = containerRef.current
    if (!node) return
    
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting)
    }, { threshold: 0.3 })

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Audio playback syncing
  useEffect(() => {
    if (!audioRef.current || isMuted) {
      if (audioRef.current) audioRef.current.pause()
      return
    }
    
    if (isVisible) {
      const playPromise = audioRef.current.play()
      if (playPromise !== undefined) {
        playPromise.catch((e) => {
          setAudioError(true)
          setIsMuted(true)
        })
      }
    } else {
      audioRef.current.pause()
    }
  }, [isVisible, isMuted])

  // Horizontal Gallery AutoPlay
  useEffect(() => {
    if (!api) return
    const interval = setInterval(() => {
      api.scrollNext()
    }, 3000)
    return () => clearInterval(interval)
  }, [api])

  // Track vertical video sequence playback
  useEffect(() => {
    if (!videoApi) return
    
    const onSelect = () => {
      setCurrentVideoIndex(videoApi.selectedScrollSnap())
    }
    
    // Initial fetch
    onSelect()
    
    videoApi.on("select", onSelect)
  }, [videoApi])


  if (!solution) {
    notFound()
  }

  const handleDownload = () => {
    if (solution.detailsPath) {
      const link = document.createElement("a")
      link.href = solution.detailsPath
      link.download = solution.detailsPath.split("/").pop() || "solution-details"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <main className="relative min-h-screen">
      <SiteHeader />

      {/* Back Navigation */}
      <div className="border-b bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <Link href="/solutions" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Solutions</span>
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 to-blue-700 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid gap-12 lg:grid-cols-12 md:items-center lg:items-stretch">
            {/* Media Box (Vertical Videos or Image) */}
            <div ref={containerRef} className="relative w-full overflow-hidden rounded-xl bg-black h-64 md:h-80 lg:h-auto lg:h-full lg:col-span-7 shadow-2xl border border-white/10 group">
              {/* Optional Background Music Track */}
              <audio ref={audioRef} src="/meetsync-music.mp3" loop />
              
              {solution.videos && solution.videos.length > 0 ? (
                <>
                  <Carousel
                    setApi={setVideoApi}
                    orientation="vertical"
                    opts={{
                      loop: true,
                      align: "start"
                    }}
                    className="w-full h-full absolute inset-0"
                  >
                    <CarouselContent className="h-full -mt-0">
                      {solution.videos.map((video, idx) => (
                        <CarouselItem key={idx} className="h-full min-h-full basis-[100%] pt-0 flex items-center justify-center bg-black">
                          <VideoSlide
                            src={video}
                            isActive={currentVideoIndex === idx}
                            isVisible={isVisible}
                            isMuted={isMuted}
                            onEnded={() => {
                              videoApi?.scrollNext()
                            }}
                          />
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                  </Carousel>

                  {/* Audio Controls Overlay */}
                  <button 
                    onClick={() => setIsMuted(!isMuted)} 
                    className="absolute bottom-4 right-4 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full backdrop-blur-md transition-all z-10 opacity-0 group-hover:opacity-100 focus:opacity-100"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                </>
              ) : solution.image ? (
                <Image
                  src={Array.isArray(solution.image) ? solution.image[0] : solution.image}
                  alt={solution.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-6xl text-white/50 bg-white/5">
                  {solution.icon}
                </div>
              )}
            </div>

            {/* Content Text Block */}
            <div className="space-y-4 lg:col-span-5">
              <Badge className="bg-white/20 text-white hover:bg-white/30 px-3 py-1 text-sm">{solution.category}</Badge>
              <h1 className="text-3xl font-bold leading-tight md:text-4xl">{solution.name}</h1>
              <p className="text-lg leading-relaxed text-blue-50 font-medium">{solution.overview}</p>

              {solution.guide && (
                <div className="space-y-1 pt-4">
                  <p className="text-sm font-semibold text-gray-200">Guide</p>
                  <p className="text-white">{solution.guide}</p>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 pt-6">
                {solution.detailsPath && (
                  <Button
                    onClick={handleDownload}
                    className="gap-2 bg-white text-blue-700 hover:bg-gray-100"
                  >
                    <Download className="h-4 w-4" />
                    Download Details
                  </Button>
                )}
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/contact">Get In Touch</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        {/* Pitch Highlight Banner */}
        {solution.pitch && (
          <div className="mb-12 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-indigo-100 p-8 md:p-12 shadow-sm text-center">
            <h2 className="text-xl md:text-2xl font-medium text-indigo-900 leading-relaxed tracking-tight">
              {solution.pitch}
            </h2>
          </div>
        )}

        {/* Full Description & About & Gallery */}
        {(solution.fullDescription || (solution.gallery && solution.gallery.length > 0)) && (
          <div className="mb-12 rounded-xl bg-white p-8 shadow-sm border border-gray-100 grid lg:grid-cols-2 gap-8 items-start">
            {solution.fullDescription && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900 border-b-2 border-blue-100 pb-2 inline-block">About The Solution</h2>
                <p className="leading-relaxed text-gray-700 text-lg">{solution.fullDescription}</p>
              </div>
            )}
            
            {/* Horizontal Auto-Scrolling Image Gallery */}
            {solution.gallery && solution.gallery.length > 0 && (
              <div className="w-full px-8">
                <Carousel
                  setApi={setApi}
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="w-full relative"
                >
                  <CarouselContent>
                    {solution.gallery.map((img, idx) => (
                      <CarouselItem key={idx} className="basis-full transition-transform hover:scale-[1.02]">
                        <div className="relative rounded-xl overflow-hidden aspect-[16/11] border border-gray-200 shadow-sm cursor-pointer hover:shadow-md transition-shadow">
                          <Image src={img} alt={`Gallery image ${idx + 1}`} fill className="object-cover" />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute -left-6 border-gray-200 hover:bg-gray-100" />
                  <CarouselNext className="absolute -right-6 border-gray-200 hover:bg-gray-100" />
                </Carousel>
              </div>
            )}
          </div>
        )}

        {/* Problem We Solved */}
        {solution.problemSolved && solution.problemSolved.length > 0 && (
          <div className="mb-12 rounded-xl bg-red-50 p-8 border border-red-100 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 rounded-lg text-red-600">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-red-900">Problem We Solved</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-6 relative">
              {solution.problemSolved.map((problem, idx) => (
                <div key={idx} className="flex gap-3 items-center text-red-800 bg-white p-4 rounded-lg shadow-sm border border-red-50 transition-all hover:-translate-y-1">
                  <div className="flex-shrink-0 text-red-500 font-bold text-lg">✕</div>
                  <span className="font-medium">{problem}</span>
                </div>
              ))}
            </div>
            {solution.problemConclusion && (
              <div className="mt-6 p-4 bg-green-100 text-green-800 rounded-lg border border-green-200 font-semibold flex items-center gap-2 shadow-sm">
                <span className="text-xl">👉</span> {solution.problemConclusion}
              </div>
            )}
          </div>
        )}

        {/* Key Features */}
        {solution.keyFeatures && solution.keyFeatures.length > 0 && (
          <div className="mb-12 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Key Features</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {solution.keyFeatures.map((feature, idx) => (
                <div key={idx} className="group flex gap-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-300 hover:shadow-md hover:-translate-y-1">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600 text-sm font-bold group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      ✓
                    </div>
                  </div>
                  <p className="text-gray-700 font-medium">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Core Modules Grid */}
        {solution.coreModules && solution.coreModules.length > 0 && (
          <div className="mb-12 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <Layers className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Core Modules</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {solution.coreModules.map((module, idx) => (
                <div key={idx} className="rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-indigo-900 mb-4 flex items-center gap-2 border-b border-indigo-100 pb-3">
                    <span className="bg-indigo-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">{idx + 1}</span>
                    {module.name}
                  </h3>
                  <ul className="space-y-3">
                    {module.features.map((item, i) => (
                      <li key={i} className="flex gap-2 text-gray-700">
                        <span className="text-indigo-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* What Makes It Powerful */}
          {solution.powerful && solution.powerful.length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                  <Zap className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-amber-900">Why It's Powerful</h2>
              </div>
              <div className="space-y-4">
                {solution.powerful.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-amber-100">
                    <b className="text-xl text-amber-500">⚡</b>
                    <span className="text-amber-900 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Impact */}
          {solution.impact && solution.impact.length > 0 && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                  <LineChart className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-emerald-900">The Impact</h2>
              </div>
              <ul className="space-y-4">
                {solution.impact.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg shadow-sm border border-emerald-100">
                    <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-bold">✓</div>
                    <span className="text-emerald-900 font-medium">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Use Cases */}
        {solution.useCases && solution.useCases.length > 0 && (
          <div className="mb-12 space-y-6 bg-gray-50 p-8 rounded-xl border border-gray-200">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Target Use Cases</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {solution.useCases.map((useCase, idx) => (
                <div key={idx} className="bg-white px-6 py-3 rounded-full shadow-sm border border-gray-200 text-gray-800 font-medium hover:border-blue-400 hover:text-blue-600 transition-colors cursor-default">
                  🎯 {useCase}
                </div>
              ))}
            </div>
          </div>
        )}



        {/* Tags */}
        {solution.tags && solution.tags.length > 0 && (
          <div className="mb-12 space-y-4">
            <h2 className="text-2xl font-bold">Related Topics</h2>
            <div className="flex flex-wrap gap-2">
              {solution.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-8 text-center space-y-4">
          <h3 className="text-xl font-bold text-gray-900">Ready to Get Started?</h3>
          <p className="text-gray-700">
            Connect with our team to learn how this solution can address your specific needs.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {solution.detailsPath && (
              <Button
                onClick={handleDownload}
                className="gap-2 bg-blue-600 text-white hover:bg-blue-700"
              >
                <Download className="h-4 w-4" />
                Download Details
              </Button>
            )}
            <Button
              variant="outline"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
