"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, User, Phone, Eye, Navigation, CheckCircle } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { SignaturePad } from "@/components/signature-pad"

const livraisons = [
  {
    id: "LIV-2841",
    chauffeur: "Mbida François",
    telephone: "+237 6 55 01 23 45",
    destination: "123 Rue Principale, Douala",
    heureArrivee: "2h 15m",
    distance: "45 km",
    statut: "en-transit",
    produits: 12,
  },
  {
    id: "LIV-2839",
    chauffeur: "Nguema Sarah",
    telephone: "+237 6 55 04 56 78",
    destination: "456 Avenue des Chênes, Yaoundé",
    heureArrivee: "1h 30m",
    distance: "28 km",
    statut: "en-transit",
    produits: 8,
  },
  {
    id: "LIV-2836",
    chauffeur: "Tchouake Jean",
    telephone: "+237 6 55 07 89 01",
    destination: "789 Rue des Ormes, Bafoussam",
    heureArrivee: "45m",
    distance: "15 km",
    statut: "en-transit",
    produits: 5,
  },
  {
    id: "LIV-2834",
    chauffeur: "Ekotto Marie",
    telephone: "+237 6 55 03 21 54",
    destination: "321 Route des Pins, Garoua",
    heureArrivee: "Prévu 15:00",
    distance: "22 km",
    statut: "planifiee",
    produits: 15,
  },
]

export function DeliveryList() {
  const [livraisonSelectionnee, setLivraisonSelectionnee] = useState<any>(null)
  const [dialogueSignatureOuvert, setDialogueSignatureOuvert] = useState(false)
  const { toast } = useToast()

  const handleSuivreLivraison = (livraison: any) => {
    toast({
      title: "Suivi Activé",
      description: `Suivi GPS en temps réel activé pour ${livraison.id}`,
    })
  }

  const handleTerminerLivraison = (livraison: any) => {
    setLivraisonSelectionnee(livraison)
    setDialogueSignatureOuvert(true)
  }

  const handleSignatureTerminee = (signatureData: string, nomSignataire: string) => {
    toast({
      title: "Livraison Terminée",
      description: `${livraisonSelectionnee?.id} a été marquée comme livrée avec succès.`,
    })
    setDialogueSignatureOuvert(false)
  }

  return (
    <>
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Livraisons Actives</CardTitle>
          <CardDescription>Suivez le statut et les informations des chauffeurs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-[500px] overflow-y-auto">
            {livraisons.map((livraison) => (
              <div
                key={livraison.id}
                className="p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">{livraison.id}</span>
                      {livraison.statut === "en-transit" ? (
                        <Badge variant="outline" className="bg-blue-500/10 text-blue-700 border-blue-500/20">
                          En Transit
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                          Planifiée
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{livraison.produits} produits</p>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Détails de la Livraison</DialogTitle>
                        <DialogDescription>Informations complètes pour {livraison.id}</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Numéro de Livraison</p>
                            <p className="font-medium">{livraison.id}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Statut</p>
                            <p className="font-medium capitalize">
                              {livraison.statut === "en-transit" ? "En transit" : "Planifiée"}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Chauffeur</p>
                            <p className="font-medium">{livraison.chauffeur}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Téléphone</p>
                            <p className="font-medium">{livraison.telephone}</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-muted-foreground">Destination</p>
                            <p className="font-medium">{livraison.destination}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Heure d'Arrivée</p>
                            <p className="font-medium">{livraison.heureArrivee}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Distance</p>
                            <p className="font-medium">{livraison.distance}</p>
                          </div>
                          <div className="col-span-2">
                            <p className="text-muted-foreground">Produits</p>
                            <p className="font-medium">{livraison.produits} articles</p>
                          </div>
                        </div>
                        <div className="flex gap-2 pt-4">
                          <Button className="flex-1" onClick={() => handleSuivreLivraison(livraison)}>
                            <Navigation className="mr-2 h-4 w-4" />
                            Suivre GPS
                          </Button>
                          {livraison.statut === "en-transit" && (
                            <Button
                              variant="outline"
                              className="flex-1 bg-transparent"
                              onClick={() => handleTerminerLivraison(livraison)}
                            >
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Terminer
                            </Button>
                          )}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <User className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">{livraison.chauffeur}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="h-3 w-3" />
                        {livraison.telephone}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    <p className="text-muted-foreground">{livraison.destination}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground shrink-0" />
                    <p className="text-muted-foreground">
                      Arrivée : <span className="font-medium text-foreground">{livraison.heureArrivee}</span>
                    </p>
                    <span className="text-xs text-muted-foreground ml-auto">{livraison.distance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={dialogueSignatureOuvert} onOpenChange={setDialogueSignatureOuvert}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirmer la Livraison</DialogTitle>
            <DialogDescription>
              Signature requise pour confirmer la livraison {livraisonSelectionnee?.id}
            </DialogDescription>
          </DialogHeader>
          {livraisonSelectionnee && (
            <SignaturePad onSave={handleSignatureTerminee} deliveryId={livraisonSelectionnee.id} />
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
