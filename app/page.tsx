"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Truck, BarChart3, Shield } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { authenticateUser } from "@/lib/auth"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const user = authenticateUser(email, password)

      if (user) {
        // Stocker les informations utilisateur (en production, utiliser un système de session sécurisé)
        localStorage.setItem("user", JSON.stringify(user))

        // Rediriger vers le dashboard approprié
        router.push("/dashboard")
      } else {
        setError("Email ou mot de passe incorrect")
      }
    } catch (err) {
      setError("Une erreur est survenue lors de la connexion")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <div className="flex justify-center mb-6">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                  <Package className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold">LogisticPro</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Bienvenue</h1>
            <p className="text-muted-foreground">Connectez-vous à votre plateforme de gestion logistique</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Connexion</CardTitle>
              <CardDescription>Entrez vos identifiants pour accéder à votre compte</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="utilisateur@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Mot de passe</Label>
                    <Link href="#" className="text-sm text-primary hover:underline">
                      Mot de passe oublié ?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Entrez votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="p-3 bg-muted rounded-lg text-sm">
                  <p className="font-medium mb-1">Compte Admin par défaut :</p>
                  <p className="text-muted-foreground text-xs">Email: admin@logisticpro.com</p>
                  <p className="text-muted-foreground text-xs">Mot de passe: Admin123!</p>
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                  {loading ? "Connexion..." : "Se connecter"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground">
            Vous n'avez pas de compte ?{" "}
            <Link href="#" className="text-primary hover:underline font-medium">
              Contactez l'administrateur
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Feature Showcase */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary via-accent to-primary/80 p-12 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/abstract-digital-network.png')] opacity-10"></div>
        <div className="relative z-10 max-w-lg space-y-8 text-primary-foreground">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold text-balance leading-tight">
              Gestion Intelligente de la Logistique et de la Chaîne d'Approvisionnement
            </h2>
            <p className="text-lg text-primary-foreground/90 text-pretty leading-relaxed">
              Automatisez vos opérations avec le suivi en temps réel, la traçabilité complète et des analyses puissantes
              pour optimiser votre chaîne d'approvisionnement.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-primary-foreground/10 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center shrink-0">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Gestion Automatisée des Stocks</h3>
                <p className="text-sm text-primary-foreground/80">
                  Suivi des inventaires en temps réel avec alertes et rapports automatisés
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-primary-foreground/10 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center shrink-0">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Suivi des Livraisons en Direct</h3>
                <p className="text-sm text-primary-foreground/80">
                  Suivi GPS et mises à jour en temps réel du statut des livraisons
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-primary-foreground/10 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center shrink-0">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Traçabilité Complète</h3>
                <p className="text-sm text-primary-foreground/80">
                  Intégration QR/RFID pour le suivi complet de l'historique des produits
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-primary-foreground/10 backdrop-blur-sm">
              <div className="h-10 w-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center shrink-0">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Analyses Avancées</h3>
                <p className="text-sm text-primary-foreground/80">
                  Tableaux de bord puissants avec des insights exploitables
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
