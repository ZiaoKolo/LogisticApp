"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, QrCode, Radio } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { notificationManager } from "@/lib/notifications"

export function TraceabilitySearch() {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = () => {
    if (searchQuery.trim()) {
      notificationManager.notify("info", "Recherche en cours", `Recherche du produit ${searchQuery}...`)
    }
  }

  const handleQRScan = () => {
    notificationManager.notify("info", "Scanner QR activé", "Positionnez le code QR dans le cadre de la caméra")
  }

  const handleRFIDScan = () => {
    notificationManager.notify("info", "Scanner RFID activé", "Approchez le lecteur RFID de l'étiquette du produit")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Rechercher un Produit</CardTitle>
        <CardDescription>
          Entrez l'identifiant du produit, scannez le code QR ou utilisez RFID pour suivre l'historique
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="manual" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="manual">Recherche Manuelle</TabsTrigger>
            <TabsTrigger value="qr">Code QR</TabsTrigger>
            <TabsTrigger value="rfid">RFID</TabsTrigger>
          </TabsList>

          <TabsContent value="manual" className="space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Entrez l'ID du produit (ex: PRD-8901)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                />
              </div>
              <Button onClick={handleSearch}>Suivre le Produit</Button>
            </div>
          </TabsContent>

          <TabsContent value="qr" className="space-y-4">
            <div className="flex flex-col items-center justify-center py-8 border-2 border-dashed border-border rounded-lg bg-muted/30">
              <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <QrCode className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Scanner le Code QR</h3>
              <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">
                Positionnez le code QR dans le cadre de la caméra pour suivre automatiquement le produit
              </p>
              <Button onClick={handleQRScan}>
                <QrCode className="mr-2 h-4 w-4" />
                Ouvrir le Scanner
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="rfid" className="space-y-4">
            <div className="flex flex-col items-center justify-center py-8 border-2 border-dashed border-border rounded-lg bg-muted/30">
              <div className="h-24 w-24 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <Radio className="h-12 w-12 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Scanner l'Étiquette RFID</h3>
              <p className="text-sm text-muted-foreground text-center max-w-sm mb-4">
                Approchez le lecteur RFID de l'étiquette du produit pour lire l'identifiant
              </p>
              <Button onClick={handleRFIDScan}>
                <Radio className="mr-2 h-4 w-4" />
                Démarrer le Scan RFID
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
