"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import { Solution } from "@/lib/solutions-data"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel"

type Props = {
  solution: Solution
}

export function SolutionCard({ solution }: Props) {
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!api) return
    const interval = setInterval(() => {
      api.scrollNext()
    }, 4000)
    return () => clearInterval(interval)
  }, [api])

  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 group">
        {Array.isArray(solution.image) && solution.image.length > 0 ? (
          <Carousel
            setApi={setApi}
            opts={{ loop: true, align: "start" }}
            className="w-full h-full"
          >
            <CarouselContent className="h-full">
              {solution.image.map((img, idx) => (
                <CarouselItem key={idx} className="h-full basis-full mt-0 pt-0">
                  <div className="relative w-full h-48">
                    <Image
                      src={img}
                      alt={`${solution.name} ${idx + 1}`}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Auto Opacity Navigation Overlays */}
            <CarouselPrevious className="absolute left-2 bg-white/80 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity border-none shadow-md" />
            <CarouselNext className="absolute right-2 bg-white/80 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity border-none shadow-md" />
          </Carousel>
        ) : typeof solution.image === "string" ? (
          <Image
            src={solution.image as string}
            alt={solution.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110 hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-200 to-blue-200 text-5xl">
            {solution.icon || "🔧"}
          </div>
        )}
      </div>

      {/* Content Container */}
      <CardHeader className="flex-1 pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <CardTitle className="text-lg line-clamp-2">{solution.name}</CardTitle>
          {solution.icon && <span className="text-2xl flex-shrink-0">{solution.icon}</span>}
        </div>
        <Badge variant="outline" className="w-fit mb-2">
          {solution.category}
        </Badge>
        <CardDescription className="line-clamp-3 text-sm leading-relaxed mb-2">
          {solution.overview}
        </CardDescription>
        {solution.pitch && (
          <div className="mt-2 text-sm font-medium italic text-blue-700 bg-blue-50 p-2 rounded-md border text-center border-blue-100">
            {solution.pitch}
          </div>
        )}
      </CardHeader>

      {/* Tags */}
      <CardContent className="pb-3">
        <div className="mb-4 flex flex-wrap gap-1">
          {solution.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      {/* CTA Button */}
      <div className="px-6 pb-6">
        <Link href={`/solutions/${solution.id}`}>
          <Button
            className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white"
          >
            Know More
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </Card>
  )
}
