"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MoreHorizontal, Edit, Trash2, QrCode, Package, ImageIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

const products = [
  {
    id: "PRD-8901",
    name: "Clavier Sans Fil",
    category: "Électronique",
    quantity: 245,
    threshold: 50,
    price: 29994,
    status: "in-stock",
    image: "/wireless-keyboard.png",
  },
  {
    id: "PRD-4523",
    name: "Chaise de Bureau",
    category: "Mobilier",
    quantity: 15,
    threshold: 20,
    price: 179994,
    status: "low-stock",
    image: "/ergonomic-office-chair.png",
  },
  {
    id: "PRD-7821",
    name: "Câble USB-C",
    category: "Électronique",
    quantity: 0,
    threshold: 100,
    price: 7794,
    status: "out-of-stock",
    image: "/usb-c-cable.jpg",
  },
  {
    id: "PRD-3456",
    name: "Bureau Debout",
    category: "Mobilier",
    quantity: 87,
    threshold: 30,
    price: 359994,
    status: "in-stock",
    image: "/standing-desk-setup.png",
  },
  {
    id: "PRD-9012",
    name: "Sac pour Ordinateur",
    category: "Accessoires",
    quantity: 156,
    threshold: 40,
    price: 47994,
    status: "in-stock",
    image: "/laptop-bag.jpg",
  },
  {
    id: "PRD-2341",
    name: "Support pour Moniteur",
    category: "Accessoires",
    quantity: 18,
    threshold: 25,
    price: 26994,
    status: "low-stock",
    image: "/monitor-stand.jpg",
  },
]

export function StockTable() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [qrDialogOpen, setQrDialogOpen] = useState(false)
  const [updateStockDialogOpen, setUpdateStockDialogOpen] = useState(false)
  const [imageDialogOpen, setImageDialogOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const { toast } = useToast()

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleEdit = (product: any) => {
    setSelectedProduct(product)
    setEditDialogOpen(true)
  }

  const handleDelete = (product: any) => {
    setSelectedProduct(product)
    setDeleteDialogOpen(true)
  }

  const handleViewQR = (product: any) => {
    setSelectedProduct(product)
    setQrDialogOpen(true)
  }

  const handleUpdateStock = (product: any) => {
    setSelectedProduct(product)
    setUpdateStockDialogOpen(true)
  }

  const handleViewImage = (product: any) => {
    setSelectedProduct(product)
    setImageDialogOpen(true)
  }

  const confirmEdit = () => {
    toast({
      title: "Produit modifié",
      description: `${selectedProduct?.name} a été mis à jour avec succès.`,
    })
    setEditDialogOpen(false)
  }

  const confirmDelete = () => {
    toast({
      title: "Produit supprimé",
      description: `${selectedProduct?.name} a été supprimé de l'inventaire.`,
      variant: "destructive",
    })
    setDeleteDialogOpen(false)
  }

  const confirmUpdateStock = () => {
    toast({
      title: "Stock mis à jour",
      description: `Le stock de ${selectedProduct?.name} a été mis à jour.`,
    })
    setUpdateStockDialogOpen(false)
  }

  const formatPrice = (price: number) => {
    return (
      new Intl.NumberFormat("fr-FR", {
        style: "decimal",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price) + " XAF"
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Inventaire des Produits</CardTitle>
          <CardDescription>{filteredProducts.length} produits en inventaire</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom ou SKU..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filtrer par catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les catégories</SelectItem>
                  <SelectItem value="Électronique">Électronique</SelectItem>
                  <SelectItem value="Mobilier">Mobilier</SelectItem>
                  <SelectItem value="Accessoires">Accessoires</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Image</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Nom du Produit</TableHead>
                    <TableHead>Catégorie</TableHead>
                    <TableHead className="text-right">Quantité</TableHead>
                    <TableHead className="text-right">Prix Unitaire</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-12 h-12 rounded-md object-cover cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => handleViewImage(product)}
                        />
                      </TableCell>
                      <TableCell className="font-mono text-sm">{product.id}</TableCell>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell className="text-right">
                        <span className="font-medium">{product.quantity}</span>
                        <span className="text-xs text-muted-foreground ml-1">/ {product.threshold}</span>
                      </TableCell>
                      <TableCell className="text-right">{formatPrice(product.price)}</TableCell>
                      <TableCell>
                        {product.status === "in-stock" && (
                          <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-500/20">
                            En Stock
                          </Badge>
                        )}
                        {product.status === "low-stock" && (
                          <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                            Stock Faible
                          </Badge>
                        )}
                        {product.status === "out-of-stock" && (
                          <Badge variant="outline" className="bg-red-500/10 text-red-700 border-red-500/20">
                            Rupture
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleViewImage(product)}>
                              <ImageIcon className="mr-2 h-4 w-4" />
                              Voir l'image
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEdit(product)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Modifier le produit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleViewQR(product)}>
                              <QrCode className="mr-2 h-4 w-4" />
                              Voir le QR Code
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleUpdateStock(product)}>
                              <Package className="mr-2 h-4 w-4" />
                              Mettre à jour le stock
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(product)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              Supprimer le produit
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Image Dialog */}
      <Dialog open={imageDialogOpen} onOpenChange={setImageDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
            <DialogDescription>
              {selectedProduct?.id} - {formatPrice(selectedProduct?.price)}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-6">
            <img
              src={selectedProduct?.image || "/placeholder.svg"}
              alt={selectedProduct?.name}
              className="w-full max-w-md h-auto rounded-lg border-2 border-border"
            />
            <div className="grid grid-cols-2 gap-4 w-full max-w-md text-sm">
              <div>
                <p className="text-muted-foreground">Catégorie</p>
                <p className="font-medium">{selectedProduct?.category}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Quantité en stock</p>
                <p className="font-medium">{selectedProduct?.quantity} unités</p>
              </div>
              <div>
                <p className="text-muted-foreground">Prix unitaire</p>
                <p className="font-medium">{formatPrice(selectedProduct?.price)}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Statut</p>
                {selectedProduct?.status === "in-stock" && (
                  <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-500/20">
                    En Stock
                  </Badge>
                )}
                {selectedProduct?.status === "low-stock" && (
                  <Badge variant="outline" className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                    Stock Faible
                  </Badge>
                )}
                {selectedProduct?.status === "out-of-stock" && (
                  <Badge variant="outline" className="bg-red-500/10 text-red-700 border-red-500/20">
                    Rupture
                  </Badge>
                )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setImageDialogOpen(false)}>Fermer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier le produit</DialogTitle>
            <DialogDescription>Modifier les informations du produit {selectedProduct?.id}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Nom du produit</Label>
              <Input defaultValue={selectedProduct?.name} />
            </div>
            <div className="space-y-2">
              <Label>Catégorie</Label>
              <Select defaultValue={selectedProduct?.category}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Électronique">Électronique</SelectItem>
                  <SelectItem value="Mobilier">Mobilier</SelectItem>
                  <SelectItem value="Accessoires">Accessoires</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Quantité</Label>
                <Input type="number" defaultValue={selectedProduct?.quantity} />
              </div>
              <div className="space-y-2">
                <Label>Prix (XAF)</Label>
                <Input type="number" defaultValue={selectedProduct?.price} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={confirmEdit}>Enregistrer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Supprimer le produit</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer <strong>{selectedProduct?.name}</strong> ? Cette action est
              irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Annuler
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* QR Code Dialog */}
      <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Code QR du produit</DialogTitle>
            <DialogDescription>
              {selectedProduct?.name} - {selectedProduct?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-64 h-64 bg-background border-2 border-border rounded-lg flex items-center justify-center">
              <img
                src={`/qr-code-.jpg?height=240&width=240&query=QR+Code+${selectedProduct?.id}`}
                alt="QR Code"
                className="w-60 h-60"
              />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Scannez ce code pour accéder aux informations du produit
            </p>
          </div>
          <DialogFooter>
            <Button onClick={() => setQrDialogOpen(false)}>Fermer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Update Stock Dialog */}
      <Dialog open={updateStockDialogOpen} onOpenChange={setUpdateStockDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mettre à jour le stock</DialogTitle>
            <DialogDescription>Ajuster la quantité en stock pour {selectedProduct?.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Quantité actuelle</Label>
              <Input type="number" value={selectedProduct?.quantity} disabled />
            </div>
            <div className="space-y-2">
              <Label>Nouvelle quantité</Label>
              <Input type="number" defaultValue={selectedProduct?.quantity} />
            </div>
            <div className="space-y-2">
              <Label>Raison de la modification</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une raison" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="reception">Réception de marchandise</SelectItem>
                  <SelectItem value="retour">Retour client</SelectItem>
                  <SelectItem value="ajustement">Ajustement d'inventaire</SelectItem>
                  <SelectItem value="perte">Perte ou dommage</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUpdateStockDialogOpen(false)}>
              Annuler
            </Button>
            <Button onClick={confirmUpdateStock}>Confirmer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
