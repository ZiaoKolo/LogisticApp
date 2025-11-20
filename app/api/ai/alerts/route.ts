import { NextResponse } from "next/server"

// Simulated AI alerts endpoint
export async function GET() {
  try {
    // In production, this would call your AI monitoring service
    const alerts = [
      {
        id: 1,
        type: "critical",
        category: "stock",
        title: "Stock Critique Détecté",
        message: "Le produit 'Laptop Dell XPS 15' atteint un niveau critique avec seulement 3 unités restantes.",
        severity: "critical",
        confidence: 0.95,
        affectedItems: ["PROD-7890"],
        recommendedAction: "Créer une commande de réapprovisionnement urgente",
        timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        type: "warning",
        category: "delivery",
        title: "Retard de Livraison Prévu",
        message: "La livraison #DL-2847 risque un retard de 2 heures en raison de conditions de trafic.",
        severity: "warning",
        confidence: 0.82,
        affectedItems: ["DL-2847"],
        recommendedAction: "Notifier le client et proposer une alternative",
        timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
      },
      {
        id: 3,
        type: "info",
        category: "optimization",
        title: "Optimisation de Route Disponible",
        message:
          "Une nouvelle route plus efficace a été identifiée pour les livraisons de demain, économie estimée de 15%.",
        severity: "info",
        confidence: 0.89,
        affectedItems: ["ROUTE-NORTH-01"],
        recommendedAction: "Appliquer l'optimisation proposée",
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      },
    ]

    return NextResponse.json({
      success: true,
      data: alerts,
      metadata: {
        total: alerts.length,
        critical: alerts.filter((a) => a.severity === "critical").length,
        warnings: alerts.filter((a) => a.severity === "warning").length,
        info: alerts.filter((a) => a.severity === "info").length,
        generated_at: new Date().toISOString(),
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur lors de la récupération des alertes" }, { status: 500 })
  }
}

// Mark alert as read
export async function PATCH(request: Request) {
  try {
    const { alertId } = await request.json()

    return NextResponse.json({
      success: true,
      message: "Alerte marquée comme lue",
      alertId,
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Erreur lors de la mise à jour de l'alerte" }, { status: 500 })
  }
}
