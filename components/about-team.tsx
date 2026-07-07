"use client"

import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, ChevronDown, ChevronUp, ArrowUpRight, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import AnimatedSection from "@/components/animated-section"
import { teamMembers, type TeamProfile } from "@/lib/team-data"

function TeamCard({ profile, highlighted }: { profile: TeamProfile; highlighted?: boolean }) {
  const [expanded, setExpanded] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [pulse, setPulse] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (highlighted && ref.current) {
      try {
        ref.current.scrollIntoView({ behavior: "smooth", block: "center" })
      } catch {}
      setPulse(true)
      const t = setTimeout(() => setPulse(false), 3500)
      return () => clearTimeout(t)
    }
  }, [highlighted])

  return (
    <Card
      id={profile.id}
      ref={ref}
      className={cn("group transition-all duration-300 hover:shadow-lg", pulse ? "ring-2 ring-blue-400 bg-blue-50" : "")}
    >
      <CardHeader className="pb-4">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4 h-32 w-32 overflow-hidden rounded-full">
            <Image
              src={profile.image || "/placeholder.svg"}
              alt={`${profile.name} portrait`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <CardTitle className="text-lg">{profile.name}</CardTitle>
          <p className="text-sm font-medium text-blue-700">{profile.role}</p>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-gray-700 leading-relaxed text-justify">
          {expanded ? profile.bio : `${profile.bio.substring(0, 120)}...`}
        </p>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => setExpanded(!expanded)}
          className="w-full text-blue-700 hover:text-blue-800"
        >
          {expanded ? (
            <>
              Show Less <ChevronUp className="ml-1 h-4 w-4" />
            </>
          ) : (
            <>
              Read More <ChevronDown className="ml-1 h-4 w-4" />
            </>
          )}
        </Button>

        {profile.projects && profile.projects.length > 0 && (
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-slate-50 via-white to-blue-50/70 p-3 shadow-sm">
            <div className="mb-2 flex items-center gap-2">
              <div className="rounded-full bg-blue-600/10 p-1.5 text-blue-600">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-700">Projects</p>
            </div>
            <ul className="space-y-2">
              {(showAllProjects ? profile.projects : profile.projects.slice(0, 4)).map((project, index) => {
                const isFeatured = index === 0 && profile.id === "j-basu"
                return (
                  <li key={`${profile.id}-${project.title}`} className="relative overflow-visible">
                  <div className={cn(
                    "w-full",
                    isFeatured ? "rounded-xl border border-amber-200 bg-amber-50/80 shadow-sm" : ""
                  )}>
                    <Link
                      href={project.href}
                      className={cn(
                        "peer block w-full rounded-xl border border-transparent bg-white/90 px-4 py-3 text-sm text-gray-700 transition hover:border-blue-200 hover:bg-blue-50/80 hover:text-blue-700",
                        isFeatured && "bg-transparent text-amber-900 hover:border-amber-300 hover:bg-amber-100/90 hover:text-amber-950"
                      )}
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <span className="flex-1 min-w-0 flex items-start gap-2 break-words leading-6">
                          {isFeatured ? (
                            <span className="rounded-full bg-amber-400/20 p-1 text-amber-600">
                              <Star className="h-3.5 w-3.5 fill-current" />
                            </span>
                          ) : (
                            <span className="mt-1 h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex-shrink-0" />
                          )}
                          <span className="font-medium leading-6 break-words">{project.title}</span>
                        </span>
                        <span className={cn(
                          "flex-shrink-0 flex items-center gap-1 text-[11px] font-medium uppercase tracking-wide text-blue-600 mt-1 sm:mt-0",
                          isFeatured && "text-amber-700"
                        )}>
                          {project.category || "Project"}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform peer-hover:translate-x-0.5 peer-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                    {isFeatured && project.description && (
                      <div className="pointer-events-none absolute left-0 right-0 top-full z-20 mt-2 rounded-2xl border border-amber-300 bg-amber-950/95 px-3 py-2 text-xs text-amber-100 shadow-xl opacity-0 transition duration-200 peer-hover:opacity-100">
                        {project.description}
                      </div>
                    )}
                  </div>
                </li>
                )
              })}
            </ul>
            {profile.projects.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                {showAllProjects ? "Show less" : `See more (${profile.projects.length - 4} more)`}
              </button>
            )}
          </div>
        )}

        <div className="flex justify-center gap-2 pt-2 border-t">
          {profile.linkedin && (
            <Button variant="outline" size="sm" asChild>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3 w-3 mr-1" />
                LinkedIn
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export function AboutTeam() {
  const [hash, setHash] = useState<string | null>(null)

  useEffect(() => {
    const setCurrent = () => setHash(window.location.hash.replace("#", "") || null)
    setCurrent()
    window.addEventListener("hashchange", setCurrent)
    return () => window.removeEventListener("hashchange", setCurrent)
  }, [])

  return (
    <AnimatedSection className="mx-auto max-w-6xl px-4">
      <div className="mb-8 text-center">
        <h2 className="text-pretty text-2xl font-semibold text-foreground mb-2">Our Team</h2>
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          Meet our dedicated team members who work tirelessly to support our mission of fostering innovation and entrepreneurship.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {teamMembers.map((profile) => (
          <TeamCard key={profile.id} profile={profile} highlighted={hash === profile.id} />
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600">
          Interested in joining our team?{" "}
          <a href="/contact" className="text-blue-700 hover:underline font-medium">
            Get in touch
          </a>
        </p>
      </div>
    </AnimatedSection>
  )
}
