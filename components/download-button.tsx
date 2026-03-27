"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

type Props = {
  href?: string
  label?: string
  onClick?: (e?: any) => void
}

export function DownloadButton({ href, label = "Download Details", onClick }: Props) {
  // If an href is provided, we render an anchor tag to utilize the native browser download capability.
  // We still attach the onClick handler so consumers can stop propagation or execute side effects.
  if (href) {
    return (
      <Button asChild variant="outline" className="w-full flex items-center gap-2 hover:shadow-sm">
        <a href={href} download onClick={onClick}>
          <Download className="h-4 w-4" />
          {label}
        </a>
      </Button>
    )
  }

  // If only an onClick is provided without an href, it means the parent component wants to govern
  // the file creation/download completely using JavaScript (e.g. generating a PDF blobs).
  if (onClick) {
    return (
      <Button onClick={onClick} variant="outline" className="w-full flex items-center gap-2 hover:shadow-sm">
        <Download className="h-4 w-4" />
        {label}
      </Button>
    )
  }

  // Safe fallback if neither is supplied
  return (
    <Button disabled variant="outline" className="w-full flex items-center gap-2">
      <Download className="h-4 w-4" />
      {label}
    </Button>
  )
}

export default DownloadButton



