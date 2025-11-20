"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { notificationManager } from "@/lib/notifications"

export function SettingsTabs() {
  const handleSave = (section: string) => {
    notificationManager.notify(
      "success",
      "Paramètres sauvegardés",
      `Les paramètres de ${section} ont été mis à jour avec succès`,
    )
  }

  return (
    <Tabs defaultValue="profile" className="space-y-4">
      <TabsList>
        <TabsTrigger value="profile">Profil</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
        <TabsTrigger value="system">Système</TabsTrigger>
      </TabsList>

      <TabsContent value="profile" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Informations du Profil</CardTitle>
            <CardDescription>Mettez à jour vos informations personnelles et de contact</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="first-name">Prénom</Label>
                <Input id="first-name" defaultValue="Jean" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="last-name">Nom</Label>
                <Input id="last-name" defaultValue="Dupont" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="jean.dupont@logisticpro.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Numéro de Téléphone</Label>
              <Input id="phone" type="tel" defaultValue="+237 6 55 01 23 45" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Rôle</Label>
              <Select defaultValue="manager">
                <SelectTrigger id="role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrateur</SelectItem>
                  <SelectItem value="manager">Responsable Logistique</SelectItem>
                  <SelectItem value="driver">Livreur</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => handleSave("profil")}>Enregistrer les Modifications</Button>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="notifications" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Préférences de Notification</CardTitle>
            <CardDescription>Configurez comment vous recevez les alertes et mises à jour</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Alertes de Stock Faible</Label>
                <p className="text-sm text-muted-foreground">
                  Recevoir des notifications quand les produits sont en stock faible
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Mises à Jour de Livraison</Label>
                <p className="text-sm text-muted-foreground">Être notifié des changements de statut de livraison</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Alertes de Retard</Label>
                <p className="text-sm text-muted-foreground">M'alerter quand les livraisons sont en retard</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notifications par Email</Label>
                <p className="text-sm text-muted-foreground">Recevoir des résumés email des activités quotidiennes</p>
              </div>
              <Switch />
            </div>
            <Button onClick={() => handleSave("notifications")}>Enregistrer les Préférences</Button>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="system" className="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Paramètres Système</CardTitle>
            <CardDescription>Configurer le comportement et les préférences de l'application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="threshold">Seuil de Stock par Défaut</Label>
              <Input id="threshold" type="number" defaultValue="50" />
              <p className="text-sm text-muted-foreground">Niveau d'alerte pour les avertissements de stock faible</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="timezone">Fuseau Horaire</Label>
              <Select defaultValue="waf">
                <SelectTrigger id="timezone">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="waf">Afrique de l'Ouest (WAT)</SelectItem>
                  <SelectItem value="cat">Afrique Centrale (CAT)</SelectItem>
                  <SelectItem value="eat">Afrique de l'Est (EAT)</SelectItem>
                  <SelectItem value="gmt">Greenwich (GMT)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Rafraîchissement Automatique du Tableau de Bord</Label>
                <p className="text-sm text-muted-foreground">
                  Mettre à jour automatiquement les données toutes les 30 secondes
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Button onClick={() => handleSave("système")}>Enregistrer les Paramètres</Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
