"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface SignaturePadProps {
  onSave: (signatureData: string, signerName: string) => void
  deliveryId: string
}

export function SignaturePad({ onSave, deliveryId }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [nomSignataire, setNomSignataire] = useState("")
  const [estVide, setEstVide] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Configuration de la taille du canvas
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Configuration du style de dessin
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.strokeStyle = "#000000"
  }, [])

  const commencerDessin = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    setIsDrawing(true)
    setEstVide(false)

    const rect = canvas.getBoundingClientRect()
    const x = "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left
    const y = "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const dessiner = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left
    const y = "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const arreterDessin = () => {
    setIsDrawing(false)
  }

  const effacerSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setEstVide(true)
  }

  const sauvegarderSignature = () => {
    const canvas = canvasRef.current
    if (!canvas || estVide || !nomSignataire.trim()) return

    const donneesSignature = canvas.toDataURL("image/png")
    onSave(donneesSignature, nomSignataire)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="nom-signataire">Nom Complet du Destinataire</Label>
        <Input
          id="nom-signataire"
          placeholder="Entrez votre nom complet"
          value={nomSignataire}
          onChange={(e) => setNomSignataire(e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label>Signature Électronique</Label>
        <div className="border-2 border-dashed border-border rounded-lg bg-accent/10">
          <canvas
            ref={canvasRef}
            className="w-full h-48 cursor-crosshair touch-none"
            onMouseDown={commencerDessin}
            onMouseMove={dessiner}
            onMouseUp={arreterDessin}
            onMouseLeave={arreterDessin}
            onTouchStart={commencerDessin}
            onTouchMove={dessiner}
            onTouchEnd={arreterDessin}
          />
        </div>
        <p className="text-xs text-muted-foreground">Signez dans la zone ci-dessus avec votre souris ou votre doigt</p>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" onClick={effacerSignature}>
          Effacer
        </Button>
        <Button onClick={sauvegarderSignature} disabled={estVide || !nomSignataire.trim()} className="flex-1">
          Confirmer la Livraison
        </Button>
      </div>
    </div>
  )
}
