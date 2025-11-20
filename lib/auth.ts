// Système d'authentification et de gestion des rôles

export type UserRole = "admin" | "gestionnaire_stock" | "livreur" | "responsable_logistique" | "agent_traceabilite"

export interface User {
  id: string
  email: string
  nom: string
  prenom: string
  role: UserRole
  actif: boolean
  dateCreation: string
}

// Utilisateur admin par défaut
export const DEFAULT_ADMIN = {
  email: "admin@logisticpro.com",
  password: "Admin123!",
  nom: "Administrateur",
  prenom: "Système",
  role: "admin" as UserRole,
}

// Permissions par rôle
export const ROLE_PERMISSIONS = {
  admin: {
    name: "Administrateur",
    description: "Accès complet à toutes les fonctionnalités",
    canAccessAll: true,
    routes: [
      "/dashboard",
      "/dashboard/stock",
      "/dashboard/deliveries",
      "/dashboard/traceability",
      "/dashboard/analytics",
      "/dashboard/ai-recommendations",
      "/dashboard/settings",
      "/dashboard/admin/users",
    ],
  },
  gestionnaire_stock: {
    name: "Gestionnaire de Stock",
    description: "Gestion des stocks, inventaires et approvisionnements",
    routes: ["/dashboard", "/dashboard/stock", "/dashboard/analytics", "/dashboard/settings"],
  },
  livreur: {
    name: "Livreur",
    description: "Suivi et gestion des livraisons",
    routes: ["/dashboard", "/dashboard/deliveries", "/dashboard/settings"],
  },
  responsable_logistique: {
    name: "Responsable Logistique",
    description: "Vue d'ensemble et analyse de la chaîne logistique",
    routes: [
      "/dashboard",
      "/dashboard/stock",
      "/dashboard/deliveries",
      "/dashboard/traceability",
      "/dashboard/analytics",
      "/dashboard/ai-recommendations",
      "/dashboard/settings",
    ],
  },
  agent_traceabilite: {
    name: "Agent de Traçabilité",
    description: "Suivi et traçabilité des produits",
    routes: ["/dashboard", "/dashboard/traceability", "/dashboard/stock", "/dashboard/settings"],
  },
}

// Vérifier si un utilisateur a accès à une route
export function hasAccess(userRole: UserRole, route: string): boolean {
  const permissions = ROLE_PERMISSIONS[userRole]
  if (permissions.canAccessAll) return true
  return permissions.routes.some((r) => route.startsWith(r))
}

// Mock function pour simuler l'authentification
export function authenticateUser(email: string, password: string): User | null {
  // Vérifier si c'est l'admin par défaut
  if (email === DEFAULT_ADMIN.email && password === DEFAULT_ADMIN.password) {
    return {
      id: "admin-001",
      email: DEFAULT_ADMIN.email,
      nom: DEFAULT_ADMIN.nom,
      prenom: DEFAULT_ADMIN.prenom,
      role: DEFAULT_ADMIN.role,
      actif: true,
      dateCreation: new Date().toISOString(),
    }
  }

  // Ici, vous ajouteriez la logique pour vérifier dans la base de données
  return null
}
