"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { UserPlus, Search, MoreVertical, Edit, Trash2, Shield } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ROLE_PERMISSIONS, type UserRole } from "@/lib/auth"

interface User {
  id: string
  email: string
  nom: string
  prenom: string
  role: UserRole
  actif: boolean
  dateCreation: string
}

export default function UsersManagementPage() {
  const [users, setUsers] = useState<User[]>([
    {
      id: "admin-001",
      email: "admin@logisticpro.com",
      nom: "Administrateur",
      prenom: "Système",
      role: "admin",
      actif: true,
      dateCreation: "2024-01-01",
    },
    {
      id: "user-001",
      email: "marie.stock@logisticpro.com",
      nom: "Dubois",
      prenom: "Marie",
      role: "gestionnaire_stock",
      actif: true,
      dateCreation: "2024-01-15",
    },
    {
      id: "user-002",
      email: "pierre.drive@logisticpro.com",
      nom: "Martin",
      prenom: "Pierre",
      role: "livreur",
      actif: true,
      dateCreation: "2024-01-20",
    },
    {
      id: "user-003",
      email: "sophie.log@logisticpro.com",
      nom: "Bernard",
      prenom: "Sophie",
      role: "responsable_logistique",
      actif: true,
      dateCreation: "2024-02-01",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [newUser, setNewUser] = useState({
    email: "",
    nom: "",
    prenom: "",
    role: "gestionnaire_stock" as UserRole,
    password: "",
  })

  const filteredUsers = users.filter(
    (user) =>
      user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleAddUser = () => {
    const user: User = {
      id: `user-${Date.now()}`,
      email: newUser.email,
      nom: newUser.nom,
      prenom: newUser.prenom,
      role: newUser.role,
      actif: true,
      dateCreation: new Date().toISOString().split("T")[0],
    }
    setUsers([...users, user])
    setDialogOpen(false)
    setNewUser({
      email: "",
      nom: "",
      prenom: "",
      role: "gestionnaire_stock",
      password: "",
    })
  }

  const handleDeleteUser = (id: string) => {
    if (id === "admin-001") {
      alert("Impossible de supprimer le compte administrateur principal")
      return
    }
    setUsers(users.filter((u) => u.id !== id))
  }

  const handleToggleStatus = (id: string) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, actif: !u.actif } : u)))
  }

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "bg-red-500/10 text-red-500 hover:bg-red-500/20"
      case "responsable_logistique":
        return "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20"
      case "gestionnaire_stock":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
      case "livreur":
        return "bg-green-500/10 text-green-500 hover:bg-green-500/20"
      case "agent_traceabilite":
        return "bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20"
      default:
        return ""
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestion des Utilisateurs</h1>
            <p className="text-muted-foreground">Gérer les comptes et attribuer les rôles</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Ajouter un Utilisateur
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Créer un Nouvel Utilisateur</DialogTitle>
                <DialogDescription>
                  Remplissez les informations pour créer un nouveau compte utilisateur
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="prenom">Prénom</Label>
                    <Input
                      id="prenom"
                      value={newUser.prenom}
                      onChange={(e) => setNewUser({ ...newUser, prenom: e.target.value })}
                      placeholder="Jean"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom</Label>
                    <Input
                      id="nom"
                      value={newUser.nom}
                      onChange={(e) => setNewUser({ ...newUser, nom: e.target.value })}
                      placeholder="Dupont"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                    placeholder="utilisateur@logisticpro.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Mot de Passe Temporaire</Label>
                  <Input
                    id="password"
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                    placeholder="Mot de passe initial"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Rôle</Label>
                  <Select
                    value={newUser.role}
                    onValueChange={(value) => setNewUser({ ...newUser, role: value as UserRole })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(ROLE_PERMISSIONS).map(
                        ([key, value]) =>
                          key !== "admin" && (
                            <SelectItem key={key} value={key}>
                              {value.name}
                            </SelectItem>
                          ),
                      )}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">{ROLE_PERMISSIONS[newUser.role].description}</p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Annuler
                </Button>
                <Button onClick={handleAddUser}>Créer l'Utilisateur</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Liste des Utilisateurs</CardTitle>
                <CardDescription>{users.length} utilisateurs enregistrés dans le système</CardDescription>
              </div>
              <div className="relative w-64">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un utilisateur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Utilisateur</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Rôle</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date de Création</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {user.role === "admin" && <Shield className="h-4 w-4 text-red-500" />}
                        {user.prenom} {user.nom}
                      </div>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getRoleBadgeColor(user.role)}>
                        {ROLE_PERMISSIONS[user.role].name}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.actif ? "default" : "secondary"}>{user.actif ? "Actif" : "Inactif"}</Badge>
                    </TableCell>
                    <TableCell>{new Date(user.dateCreation).toLocaleDateString("fr-FR")}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier le Rôle
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleToggleStatus(user.id)}>
                            {user.actif ? "Désactiver" : "Activer"}
                          </DropdownMenuItem>
                          {user.id !== "admin-001" && (
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteUser(user.id)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              Supprimer
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Administrateurs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users.filter((u) => u.role === "admin").length}</div>
              <p className="text-xs text-muted-foreground">Accès complet au système</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Gestionnaires</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {users.filter((u) => u.role === "gestionnaire_stock" || u.role === "responsable_logistique").length}
              </div>
              <p className="text-xs text-muted-foreground">Stock et logistique</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Agents Terrain</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {users.filter((u) => u.role === "livreur" || u.role === "agent_traceabilite").length}
              </div>
              <p className="text-xs text-muted-foreground">Livreurs et traçabilité</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
