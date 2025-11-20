import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Truck, AlertTriangle, CheckCircle } from "lucide-react"

const activities = [
  {
    id: 1,
    type: "delivery",
    title: "Livraison #DEL-2841 terminée",
    description: "Livrée avec succès au client",
    time: "Il y a 2 minutes",
    icon: Truck,
    status: "success",
  },
  {
    id: 2,
    type: "stock",
    title: "Alerte stock faible: Produit #PRD-4523",
    description: "Stock actuel: 15 unités (seuil: 20)",
    time: "Il y a 15 minutes",
    icon: AlertTriangle,
    status: "warning",
  },
  {
    id: 3,
    type: "stock",
    title: "Nouveau stock reçu: Produit #PRD-8901",
    description: "500 unités ajoutées à l'inventaire",
    time: "Il y a 1 heure",
    icon: Package,
    status: "info",
  },
  {
    id: 4,
    type: "delivery",
    title: "Livraison #DEL-2839 en transit",
    description: "Arrivée prévue: 2 heures 30 minutes",
    time: "Il y a 2 heures",
    icon: Truck,
    status: "info",
  },
  {
    id: 5,
    type: "system",
    title: "Audit d'inventaire terminé",
    description: "Tous les produits vérifiés et mis à jour",
    time: "Il y a 3 heures",
    icon: CheckCircle,
    status: "success",
  },
]

const statusColors = {
  success: "bg-green-500/10 text-green-700 dark:text-green-400",
  warning: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400",
  info: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activité Récente</CardTitle>
        <CardDescription>Dernières mises à jour de vos opérations logistiques</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
            >
              <div
                className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                  statusColors[activity.status as keyof typeof statusColors]
                }`}
              >
                <activity.icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
