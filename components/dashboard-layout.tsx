"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Package,
  LayoutDashboard,
  Truck,
  QrCode,
  BarChart3,
  Settings,
  Menu,
  X,
  LogOut,
  User,
  Users,
  Brain,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ROLE_PERMISSIONS, hasAccess, type User as AuthUser } from "@/lib/auth"
import { NotificationCenter } from "@/components/notification-center"

const allNavigation = [
  { name: "Tableau de Bord", href: "/dashboard", icon: LayoutDashboard, roles: ["all"] },
  {
    name: "Gestion des Stocks",
    href: "/dashboard/stock",
    icon: Package,
    roles: ["admin", "gestionnaire_stock", "responsable_logistique", "agent_traceabilite"],
  },
  {
    name: "Traçabilité",
    href: "/dashboard/traceability",
    icon: QrCode,
    roles: ["admin", "responsable_logistique", "agent_traceabilite"],
  },
  {
    name: "Livraisons",
    href: "/dashboard/deliveries",
    icon: Truck,
    roles: ["admin", "livreur", "responsable_logistique"],
  },
  {
    name: "Recommandations IA",
    href: "/dashboard/ai-recommendations",
    icon: Brain,
    roles: ["admin", "responsable_logistique"],
  },
  {
    name: "Analyses",
    href: "/dashboard/analytics",
    icon: BarChart3,
    roles: ["admin", "gestionnaire_stock", "responsable_logistique"],
  },
  { name: "Gestion Utilisateurs", href: "/dashboard/admin/users", icon: Users, roles: ["admin"] },
  { name: "Paramètres", href: "/dashboard/settings", icon: Settings, roles: ["all"] },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      const user = JSON.parse(userStr) as AuthUser
      setCurrentUser(user)

      // Vérifier si l'utilisateur a accès à la route actuelle
      if (!hasAccess(user.role, pathname)) {
        router.push("/dashboard")
      }
    } else {
      router.push("/")
    }
  }, [pathname, router])

  const handleLogout = () => {
    localStorage.removeItem("user")
    router.push("/")
  }

  const navigation = currentUser
    ? allNavigation.filter((item) => item.roles.includes("all") || item.roles.includes(currentUser.role))
    : []

  if (!currentUser) {
    return <div className="flex items-center justify-center min-h-screen">Chargement...</div>
  }

  const roleInfo = ROLE_PERMISSIONS[currentUser.role]

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-card border-r border-border transition-transform lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Package className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">LogisticPro</span>
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {currentUser.prenom} {currentUser.nom}
                </p>
                <p className="text-xs text-muted-foreground truncate">{roleInfo.name}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
          <div className="flex items-center justify-between px-4 py-4 lg:px-8">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center gap-2 ml-auto">
              <NotificationCenter />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Mon Compte</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profil</DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/settings">Paramètres</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Déconnexion</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
