"use client"

import * as React from "react"
import { generateQRCodeSVG } from "@/lib/qr-generator"

export function QRCodeSVG({ data, size = 200 }: { data: string; size?: number }) {
  const [svg, setSvg] = React.useState<string | null>(null)

  React.useEffect(() => {
    let mounted = true
    generateQRCodeSVG(data, size)
      .then((s) => {
        if (mounted) setSvg(s)
      })
      .catch((err) => {
        console.error("QR generation failed:", err)
      })

    return () => {
      mounted = false
    }
  }, [data, size])

  if (!svg) return <div className="inline-block" style={{ width: size, height: size }} />

  // SVG string is safe here because it comes from a deterministic library; render inline
  return <div className="inline-block" dangerouslySetInnerHTML={{ __html: svg }} />
}
