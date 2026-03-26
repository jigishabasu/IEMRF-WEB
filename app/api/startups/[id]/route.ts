import { NextRequest, NextResponse } from "next/server"
import { startups } from "@/lib/startups-data"

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params

  const startup = startups.find(s => s.id === id)

  if (!startup) {
    return NextResponse.json(
      { error: "Startup not found" },
      { status: 404 }
    )
  }

  return NextResponse.json({
    startup,
    updatedAt: new Date().toISOString(),
  })
}