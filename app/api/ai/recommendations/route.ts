import { NextResponse } from "next/server"

// Simulated AI recommendations endpoint
export async function GET() {
  try {
    // In production, this would call your AI model/service
    const recommendations = [
      {
        id: 1,
        category: "stock_optimization",
        priority: "high",
        title: "Réapprovisionnement Intelligent",
        description:
          "Basé sur les tendances de vente des 3 derniers mois, nous recommandons d'augmenter le stock de 'Smartphones Samsung' de 30% avant la saison haute.",
        impact: "Réduction potentielle de 40% des ruptures de stock",
        confidence: 0.92,
        potentialSavings: 12500,
        affectedProducts: ["PROD-1234", "PROD-5678"],
        actions: [
          { type: "create_order", label: "Créer une commande" },
          { type: "view_details", label: "Voir les détails" },
        ],
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        category: "route_optimization",
        priority: "medium",
        title: "Consolidation des Livraisons",
        description:
          "5 livraisons dans la zone Nord peuvent être regroupées en 2 trajets, réduisant les coûts de transport et l'empreinte carbone.",
        impact: "Économie de 35% sur les coûts de transport",
        confidence: 0.88,
        potentialSavings: 3200,
        affectedDeliveries: ["DL-2847", "DL-2848", "DL-2849", "DL-2850", "DL-2851"],
        actions: [
          { type: "apply_route", label: "Appliquer la route" },
          { type: "view_simulation", label: "Voir la simulation" },
        ],
        createdAt: new Date().toISOString(),
      },
    ]

    return NextResponse.json({
      success: true,
      data: recommendations,
      metadata: {
        total: recommendations.length,
        generated_at: new Date().toISOString(),
        model_version: "v2.1.0",
      },
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Erreur lors de la génération des recommandations" },
      { status: 500 },
    )
  }
}
