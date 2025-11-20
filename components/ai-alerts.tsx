"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, AlertCircle, Info, CheckCircle, X } from "lucide-react"
import { useState } from "react"

const mockAlerts = [
  {
    id: 1,
    type: "critical",
    title: "Stock Critique Détecté",
    message: "Le produit 'Laptop Dell XPS 15' atteint un niveau critique avec seulement 3 unités restantes.",
    timestamp: "Il y a 5 minutes",
    action: "Créer une commande",
  },
  {
    id: 2,
    type: "warning",
    title: "Retard de Livraison Prévu",
    message: "La livraison #DL-2847 risque un retard de 2 heures en raison de conditions de trafic.",
    timestamp: "Il y a 15 minutes",
    action: "Voir les détails",
  },
  {
    id: 3,
    type: "info",
    title: "Optimisation de Route Disponible",
    message:
      "Une nouvelle route plus efficace a été identifiée pour les livraisons de demain, économie estimée de 15%.",
    timestamp: "Il y a 1 heure",
    action: "Appliquer",
  },
  {
    id: 4,
    type: "warning",
    title: "Augmentation de Demande Prévue",
    message:
      "Une augmentation de 25% de la demande est prévue pour les catégories électronique dans les 7 prochains jours.",
    timestamp: "Il y a 2 heures",
    action: "Ajuster les stocks",
  },
  {
    id: 5,
    type: "success",
    title: "Objectif de Performance Atteint",
    message: "Le taux de livraison à temps a atteint 95% ce mois-ci, dépassant l'objectif de 90%.",
    timestamp: "Il y a 3 heures",
    action: "Voir le rapport",
  },
]

const alertConfig = {
  critical: {
    icon: AlertTriangle,
    variant: "destructive" as const,
    bgColor: "bg-destructive/10",
    textColor: "text-destructive",
  },
  warning: {
    icon: AlertCircle,
    variant: "default" as const,
    bgColor: "bg-orange-500/10",
    textColor: "text-orange-500",
  },
  info: {
    icon: Info,
    variant: "secondary" as const,
    bgColor: "bg-blue-500/10",
    textColor: "text-blue-500",
  },
  success: {
    icon: CheckCircle,
    variant: "default" as const,
    bgColor: "bg-green-500/10",
    textColor: "text-green-500",
  },
}

export function AiAlerts() {
  const [alerts, setAlerts] = useState(mockAlerts)

  const dismissAlert = (id: number) => {
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alertes Intelligentes en Temps Réel</CardTitle>
        <CardDescription>
          Notifications automatiques basées sur l'analyse IA de vos opérations logistiques
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle className="h-12 w-12 mx-auto mb-3 text-green-500" />
              <p className="font-medium">Aucune alerte active</p>
              <p className="text-sm">Toutes vos opérations fonctionnent normalement</p>
            </div>
          ) : (
            alerts.map((alert) => {
              const config = alertConfig[alert.type as keyof typeof alertConfig]
              const Icon = config.icon

              return (
                <div
                  key={alert.id}
                  className={`flex gap-4 p-4 rounded-lg border ${config.bgColor} relative group transition-all hover:shadow-md`}
                >
                  <div className={`shrink-0 ${config.textColor}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-sm">{alert.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => dismissAlert(alert.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                      <Button size="sm" variant={config.variant}>
                        {alert.action}
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
