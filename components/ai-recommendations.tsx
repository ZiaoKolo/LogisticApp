"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Package, Truck, Clock, DollarSign, BarChart3, Zap } from "lucide-react"
import { Progress } from "@/components/ui/progress"

const mockRecommendations = [
  {
    id: 1,
    category: "Optimisation des Stocks",
    icon: Package,
    priority: "high",
    title: "Réapprovisionnement Intelligent",
    description:
      "Basé sur les tendances de vente des 3 derniers mois, nous recommandons d'augmenter le stock de 'Smartphones Samsung' de 30% avant la saison haute.",
    impact: "Réduction potentielle de 40% des ruptures de stock",
    confidence: 92,
    savings: "12,500 €",
    actions: ["Voir les détails", "Créer une commande"],
  },
  {
    id: 2,
    category: "Optimisation des Routes",
    icon: Truck,
    priority: "medium",
    title: "Consolidation des Livraisons",
    description:
      "5 livraisons dans la zone Nord peuvent être regroupées en 2 trajets, réduisant les coûts de transport et l'empreinte carbone.",
    impact: "Économie de 35% sur les coûts de transport",
    confidence: 88,
    savings: "3,200 €",
    actions: ["Appliquer la route", "Voir la simulation"],
  },
  {
    id: 3,
    category: "Prévision de Demande",
    icon: TrendingUp,
    priority: "high",
    title: "Pic de Demande Anticipé",
    description:
      "L'analyse des données historiques et des tendances du marché prédit une augmentation de 45% de la demande en électronique dans les 2 prochaines semaines.",
    impact: "Préparation optimale pour augmentation de demande",
    confidence: 85,
    savings: "8,700 €",
    actions: ["Ajuster les stocks", "Voir les prévisions"],
  },
  {
    id: 4,
    category: "Efficacité Opérationnelle",
    icon: Clock,
    priority: "medium",
    title: "Optimisation des Horaires",
    description:
      "Les données montrent que les livraisons effectuées entre 10h-14h ont un taux de réussite 25% plus élevé. Ajustez les plannings pour maximiser l'efficacité.",
    impact: "Amélioration de 25% du taux de livraison réussie",
    confidence: 90,
    savings: "4,500 €",
    actions: ["Optimiser les horaires", "Voir l'analyse"],
  },
  {
    id: 5,
    category: "Réduction des Coûts",
    icon: DollarSign,
    priority: "low",
    title: "Optimisation des Fournisseurs",
    description:
      "3 fournisseurs alternatifs offrent des prix 15% inférieurs pour des produits similaires avec des délais de livraison comparables.",
    impact: "Économie annuelle potentielle de 18,000 €",
    confidence: 78,
    savings: "18,000 €",
    actions: ["Comparer les fournisseurs", "Demander des devis"],
  },
]

const priorityConfig = {
  high: { label: "Haute", variant: "destructive" as const },
  medium: { label: "Moyenne", variant: "default" as const },
  low: { label: "Basse", variant: "secondary" as const },
}

export function AiRecommendations() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>Recommandations Intelligentes</CardTitle>
            <CardDescription>
              Suggestions basées sur l'analyse IA de vos données pour optimiser vos opérations
            </CardDescription>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Zap className="h-3 w-3" />
            IA Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {mockRecommendations.map((rec) => {
            const Icon = rec.icon
            const priorityInfo = priorityConfig[rec.priority as keyof typeof priorityConfig]

            return (
              <div key={rec.id} className="border rounded-lg p-4 space-y-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex gap-3 flex-1">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-semibold">{rec.title}</h4>
                        <Badge variant={priorityInfo.variant} className="text-xs">
                          Priorité {priorityInfo.label}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{rec.category}</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">{rec.description}</p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Confiance de l'IA</span>
                      <span className="font-medium">{rec.confidence}%</span>
                    </div>
                    <Progress value={rec.confidence} className="h-2" />
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/10">
                    <span className="text-sm text-muted-foreground">Économie potentielle</span>
                    <span className="font-semibold text-green-600">{rec.savings}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <p className="text-sm text-muted-foreground">
                    <BarChart3 className="h-4 w-4 inline mr-1" />
                    {rec.impact}
                  </p>
                  <div className="flex gap-2">
                    {rec.actions.map((action, idx) => (
                      <Button key={idx} size="sm" variant={idx === 0 ? "default" : "outline"}>
                        {action}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
