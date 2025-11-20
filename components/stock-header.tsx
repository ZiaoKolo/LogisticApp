"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Download, Upload } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ImportExportDialog } from "@/components/import-export-dialog"
import { useToast } from "@/hooks/use-toast"

export function StockHeader() {
  const [importDialogOpen, setImportDialogOpen] = useState(false)
  const [exportDialogOpen, setExportDialogOpen] = useState(false)
  const [addProductDialogOpen, setAddProductDialogOpen] = useState(false)
  const [newProduct, setNewProduct] = useState({
    nom: "",
    sku: "",
    categorie: "",
    quantite: "",
    prix: "",
    seuil: "20",
  })
  const { toast } = useToast()

  const handleAddProduct = () => {
    // Validation
    if (!newProduct.nom || !newProduct.sku || !newProduct.categorie || !newProduct.quantite || !newProduct.prix) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs requis",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Produit Ajouté",
      description: `${newProduct.nom} a été ajouté à l'inventaire avec succès`,
    })

    // Réinitialiser le formulaire
    setNewProduct({
      nom: "",
      sku: "",
      categorie: "",
      quantite: "",
      prix: "",
      seuil: "20",
    })
    setAddProductDialogOpen(false)
  }

  return (
    <div className="space-y-4 animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Gestion de Stock
        </h1>
        <p className="text-muted-foreground">Gérez votre inventaire et suivez les mouvements de produits</p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <Dialog open={addProductDialogOpen} onOpenChange={setAddProductDialogOpen}>
            <DialogTrigger asChild>
              <Button className="hover-lift transition-all duration-300">
                <Plus className="mr-2 h-4 w-4" />
                Ajouter un Produit
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md animate-scale-in">
              <DialogHeader>
                <DialogTitle>Ajouter un Nouveau Produit</DialogTitle>
                <DialogDescription>
                  Entrez les détails du nouveau produit à ajouter à l&apos;inventaire
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="product-name">Nom du Produit</Label>
                  <Input
                    id="product-name"
                    placeholder="Entrez le nom du produit"
                    value={newProduct.nom}
                    onChange={(e) => setNewProduct({ ...newProduct, nom: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="product-image">Image du Produit</Label>
                  <Input id="product-image" type="file" accept="image/*" />
                  <p className="text-xs text-muted-foreground">Format: JPG, PNG (Max 5 Mo)</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sku">SKU</Label>
                  <Input
                    id="sku"
                    placeholder="PRD-XXXX"
                    value={newProduct.sku}
                    onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Catégorie</Label>
                    <Select
                      value={newProduct.categorie}
                      onValueChange={(value) => setNewProduct({ ...newProduct, categorie: value })}
                    >
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Sélectionner" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electronics">Électronique</SelectItem>
                        <SelectItem value="furniture">Mobilier</SelectItem>
                        <SelectItem value="clothing">Vêtements</SelectItem>
                        <SelectItem value="food">Alimentation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantité</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="0"
                      value={newProduct.quantite}
                      onChange={(e) => setNewProduct({ ...newProduct, quantite: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Prix Unitaire (XAF)</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="0"
                      value={newProduct.prix}
                      onChange={(e) => setNewProduct({ ...newProduct, prix: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="threshold">Seuil Minimum</Label>
                    <Input
                      id="threshold"
                      type="number"
                      placeholder="20"
                      value={newProduct.seuil}
                      onChange={(e) => setNewProduct({ ...newProduct, seuil: e.target.value })}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddProductDialogOpen(false)}>
                  Annuler
                </Button>
                <Button onClick={handleAddProduct}>Ajouter le Produit</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            variant="outline"
            className="hover-lift transition-all duration-300 bg-transparent"
            onClick={() => setImportDialogOpen(true)}
          >
            <Upload className="mr-2 h-4 w-4" />
            Importer
          </Button>
          <Button
            variant="outline"
            className="hover-lift transition-all duration-300 bg-transparent"
            onClick={() => setExportDialogOpen(true)}
          >
            <Download className="mr-2 h-4 w-4" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Dialogues d'import/export */}
      <ImportExportDialog
        type="import"
        dataType="produits"
        open={importDialogOpen}
        onOpenChange={setImportDialogOpen}
      />
      <ImportExportDialog
        type="export"
        dataType="produits"
        open={exportDialogOpen}
        onOpenChange={setExportDialogOpen}
      />
    </div>
  )
}
