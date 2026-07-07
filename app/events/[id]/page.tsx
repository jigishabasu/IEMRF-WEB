import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { AnimatedSection } from "@/components/animated-section"
import { getEventById, pastEvents, upcomingEvents } from "@/lib/events-data"
import { EventRegisterForm } from "@/components/event-register"

function renderTextWithLinks(text: string) {
  const parts = text.split(/(https?:\/\/\S+)/g)
  return parts.map((part, index) => {
    if (!part) return null
    if (/^https?:\/\//.test(part)) {
      return (
        <a key={`${part}-${index}`} href={part} target="_blank" rel="noreferrer" className="font-medium text-blue-700 underline decoration-1 underline-offset-2 break-all">
          {part}
        </a>
      )
    }
    return <span key={`${part}-${index}`}>{part}</span>
  })
}

export default function EventDetailPage({ params, searchParams }: { params: { id: string }; searchParams: { [key: string]: string | string[] | undefined } }) {
  const event = getEventById(params.id)
  const wantsRegister = typeof searchParams?.register !== "undefined"
  const isUpcoming = upcomingEvents.some((e) => e.id === params.id)
  if (!event) notFound()
  const dateStr = new Date(event.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })
  const descriptionLines = event.description.split("\n").filter(Boolean)
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <AnimatedSection>
          <div className="mb-6">
            <Link href="/events" className="inline-flex items-center text-sm font-medium text-blue-700 hover:underline">
              ← Back to Events
            </Link>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <img src={event.image || "/placeholder.jpg"} alt={event.title} className="h-full max-h-[70vh] w-full rounded-2xl border border-slate-200 object-contain bg-white shadow-sm" />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">{event.category}</span>
                {isUpcoming && <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Upcoming</span>}
              </div>
              <h1 className="mt-4 text-pretty text-3xl font-bold text-gray-900">{event.title}</h1>
              <div className="mt-3 space-y-2 text-sm text-gray-600">
                <p><span className="font-semibold text-gray-900">Date:</span> {dateStr}</p>
                <p><span className="font-semibold text-gray-900">Venue:</span> {event.location}</p>
                {event.speaker && <p><span className="font-semibold text-gray-900">Speaker:</span> {event.speaker}</p>}
              </div>

              {(event.websiteUrl || event.applyUrl) && (
                <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                  <h2 className="text-sm font-semibold text-blue-900">Quick links</h2>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {event.websiteUrl && (
                      <a href={event.websiteUrl} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm ring-1 ring-blue-200 hover:bg-blue-100">
                        Official Website
                      </a>
                    )}
                    {event.applyUrl && (
                      <a href={event.applyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
                        Apply Now
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <h2 className="text-lg font-semibold text-gray-900">About this event</h2>
                <div className="mt-4 space-y-3">
                  {descriptionLines.map((line, index) => {
                    const trimmed = line.trim()
                    if (!trimmed) return null
                    if (trimmed.startsWith("•")) {
                      return (
                        <ul key={`${line}-${index}`} className="ml-5 list-disc space-y-2 text-sm leading-7 text-gray-700">
                          <li>{renderTextWithLinks(trimmed.replace(/^•\s*/, ""))}</li>
                        </ul>
                      )
                    }
                    return (
                      <p key={`${line}-${index}`} className="text-sm leading-7 text-gray-700">
                        {renderTextWithLinks(trimmed)}
                      </p>
                    )
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {isUpcoming && (
                  event.applyUrl ? (
                    <a href={event.applyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Apply Now</a>
                  ) : event.registrationDisabled ? (
                    <button
                      className="inline-flex items-center rounded-md bg-emerald-400 px-4 py-2 text-sm font-semibold text-white"
                      disabled
                      title="Registration disabled for this event"
                    >
                      Register
                    </button>
                  ) : (
                    <a href="#register" className="inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">{wantsRegister ? 'Complete Registration' : 'Register'}</a>
                  )
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {isUpcoming && !event.registrationDisabled && (
                  <div className="mt-12" id="register">
                    <AnimatedSection>
                      <h2 className="text-lg font-semibold text-gray-900">Register for this event</h2>
                      <EventRegisterForm />
                    </AnimatedSection>
                  </div>
                )}
      </section>
      <SiteFooter />
    </main>
  )
}


