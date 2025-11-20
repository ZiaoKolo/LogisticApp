"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation } from "lucide-react"

export function DeliveryMap() {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Carte de Livraison en Direct</CardTitle>
        <CardDescription>Suivi GPS en temps réel des livraisons actives</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-[4/3] rounded-lg border border-border bg-muted/30 overflow-hidden">
          {/* Carte avec image de fond */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="/city-map-roads-visualization.jpg"
              alt="Carte de livraison"
              className="w-full h-full object-cover opacity-60"
            />
          </div>

          {/* Marqueurs de livraison animés */}
          <div className="absolute top-1/4 left-1/3 animate-pulse">
            <div className="relative">
              <div className="h-6 w-6 rounded-full bg-blue-500 border-2 border-white shadow-lg flex items-center justify-center">
                <Navigation className="h-3 w-3 text-white" />
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <Badge className="bg-blue-500 text-white text-xs">LIV-2841</Badge>
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 right-1/4 animate-pulse" style={{ animationDelay: "0.5s" }}>
            <div className="relative">
              <div className="h-6 w-6 rounded-full bg-blue-500 border-2 border-white shadow-lg flex items-center justify-center">
                <Navigation className="h-3 w-3 text-white" />
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <Badge className="bg-blue-500 text-white text-xs">LIV-2839</Badge>
              </div>
            </div>
          </div>

          <div className="absolute bottom-1/3 left-1/2 animate-pulse" style={{ animationDelay: "1s" }}>
            <div className="relative">
              <div className="h-6 w-6 rounded-full bg-blue-500 border-2 border-white shadow-lg flex items-center justify-center">
                <Navigation className="h-3 w-3 text-white" />
              </div>
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <Badge className="bg-blue-500 text-white text-xs">LIV-2836</Badge>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                <span>En Transit (3)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-green-600" />
                <span>Points de Livraison</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
