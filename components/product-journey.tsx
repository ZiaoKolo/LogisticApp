import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, Factory, Warehouse, Truck, Store, CheckCircle } from "lucide-react"

const journeySteps = [
  {
    id: 1,
    title: "Fabrication",
    location: "Usine de Shenzhen, Chine",
    date: "2025-01-15",
    time: "09h30",
    status: "completed",
    icon: Factory,
    description: "Produit fabriqué et contrôle qualité effectué",
    details: "Lot: #MFG-2025-001 | Inspecteur: Zhang Wei",
  },
  {
    id: 2,
    title: "Réception Entrepôt",
    location: "Centre de Distribution Principal",
    date: "2025-01-20",
    time: "14h15",
    status: "completed",
    icon: Warehouse,
    description: "Reçu et stocké dans l'entrepôt",
    details: "Emplacement: Allée 12, Rack B3 | Manutentionnaire: Jean Dupont",
  },
  {
    id: 3,
    title: "Inspection Qualité",
    location: "Département Contrôle Qualité",
    date: "2025-01-21",
    time: "10h00",
    status: "completed",
    icon: CheckCircle,
    description: "A passé tous les tests de contrôle qualité",
    details: "Inspecteur: Marie Martin | Résultat: CONFORME",
  },
  {
    id: 4,
    title: "En Transit",
    location: "Route: Paris vers Lyon",
    date: "2025-01-25",
    time: "08h45",
    status: "in-progress",
    icon: Truck,
    description: "Livraison en cours",
    details: "Chauffeur: Pierre Bernard | Véhicule: TRK-456 | HPA: 2h 30min",
  },
  {
    id: 5,
    title: "Livraison",
    location: "Emplacement Client",
    date: "2025-01-25",
    time: "Estimé 18h00",
    status: "pending",
    icon: Store,
    description: "Planifiée pour livraison",
    details: "Client: ABC Corporation | Contact: +33 1 55 01 23 45",
  },
]

export function ProductJourney() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Parcours du Produit</CardTitle>
            <CardDescription>Historique de suivi complet pour le produit PRD-8901</CardDescription>
          </div>
          <Badge className="bg-primary text-primary-foreground">
            <Package className="mr-1 h-3 w-3" />
            PRD-8901
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {journeySteps.map((step, index) => (
            <div key={step.id} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div
                  className={`h-12 w-12 rounded-full flex items-center justify-center ${
                    step.status === "completed"
                      ? "bg-green-500/10 text-green-600"
                      : step.status === "in-progress"
                        ? "bg-blue-500/10 text-blue-600"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  <step.icon className="h-6 w-6" />
                </div>
                {index < journeySteps.length - 1 && (
                  <div
                    className={`w-0.5 flex-1 min-h-16 ${step.status === "completed" ? "bg-green-500/30" : "bg-border"}`}
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.location}</p>
                  </div>
                  {step.status === "completed" && (
                    <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-500/20">
                      Terminé
                    </Badge>
                  )}
                  {step.status === "in-progress" && (
                    <Badge variant="outline" className="bg-blue-500/10 text-blue-700 border-blue-500/20">
                      En Cours
                    </Badge>
                  )}
                  {step.status === "pending" && (
                    <Badge variant="outline" className="bg-gray-500/10 text-gray-700 border-gray-500/20">
                      En Attente
                    </Badge>
                  )}
                </div>
                <p className="text-sm mb-2">{step.description}</p>
                <p className="text-xs text-muted-foreground mb-3">
                  {step.date} à {step.time}
                </p>
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <p className="text-xs font-mono">{step.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
