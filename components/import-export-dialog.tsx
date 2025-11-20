"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Upload, Download, FileSpreadsheet, FileText, Check } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ImportExportDialogProps {
  type: "import" | "export"
  dataType: "produits" | "livraisons" | "utilisateurs" | "tous"
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ImportExportDialog({ type, dataType, open, onOpenChange }: ImportExportDialogProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedFormat, setSelectedFormat] = useState<"csv" | "excel" | "json">("excel")
  const { toast } = useToast()

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsProcessing(true)

    // Simulation de l'importation
    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast({
      title: "Importation Réussie",
      description: `Les données de ${dataType} ont été importées avec succès depuis ${file.name}`,
    })

    setIsProcessing(false)
    onOpenChange(false)
  }

  const handleExport = async () => {
    setIsProcessing(true)

    // Simulation de l'exportation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Créer un fichier fictif pour téléchargement
    const data = getExportData()
    let blob: Blob
    let filename: string

    switch (selectedFormat) {
      case "csv":
        blob = new Blob([data.csv], { type: "text/csv" })
        filename = `${dataType}_${new Date().toISOString().split("T")[0]}.csv`
        break
      case "excel":
        blob = new Blob([data.excel], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })
        filename = `${dataType}_${new Date().toISOString().split("T")[0]}.xlsx`
        break
      case "json":
        blob = new Blob([data.json], { type: "application/json" })
        filename = `${dataType}_${new Date().toISOString().split("T")[0]}.json`
        break
    }

    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    toast({
      title: "Exportation Réussie",
      description: `Les données de ${dataType} ont été exportées au format ${selectedFormat.toUpperCase()}`,
    })

    setIsProcessing(false)
    onOpenChange(false)
  }

  const getExportData = () => {
    // Données fictives pour l'exportation
    const csvData = `ID,Nom,Catégorie,Quantité,Prix\nPROD-001,Clavier Sans Fil,Électronique,245,45000\nPROD-002,Chaise Ergonomique,Mobilier,89,125000`
    const jsonData = JSON.stringify(
      [
        { id: "PROD-001", nom: "Clavier Sans Fil", categorie: "Électronique", quantite: 245, prix: 45000 },
        { id: "PROD-002", nom: "Chaise Ergonomique", categorie: "Mobilier", quantite: 89, prix: 125000 },
      ],
      null,
      2,
    )

    return {
      csv: csvData,
      excel: csvData, // Simplifié pour la démo
      json: jsonData,
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] animate-scale-in">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {type === "import" ? (
              <>
                <Upload className="h-5 w-5 text-primary" />
                Importer des Données
              </>
            ) : (
              <>
                <Download className="h-5 w-5 text-primary" />
                Exporter des Données
              </>
            )}
          </DialogTitle>
          <DialogDescription>
            {type === "import"
              ? `Sélectionnez un fichier pour importer les données de ${dataType}`
              : `Choisissez le format pour exporter les données de ${dataType}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {type === "export" && (
            <div className="space-y-3">
              <Label>Format d&apos;Exportation</Label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setSelectedFormat("csv")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all hover:bg-accent/50 ${
                    selectedFormat === "csv" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <FileText className="h-8 w-8 text-muted-foreground" />
                  <span className="text-sm font-medium">CSV</span>
                  {selectedFormat === "csv" && <Check className="h-4 w-4 text-primary absolute top-2 right-2" />}
                </button>

                <button
                  onClick={() => setSelectedFormat("excel")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all hover:bg-accent/50 relative ${
                    selectedFormat === "excel" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <FileSpreadsheet className="h-8 w-8 text-green-600" />
                  <span className="text-sm font-medium">Excel</span>
                  {selectedFormat === "excel" && <Check className="h-4 w-4 text-primary absolute top-2 right-2" />}
                </button>

                <button
                  onClick={() => setSelectedFormat("json")}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all hover:bg-accent/50 relative ${
                    selectedFormat === "json" ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <FileText className="h-8 w-8 text-blue-600" />
                  <span className="text-sm font-medium">JSON</span>
                  {selectedFormat === "json" && <Check className="h-4 w-4 text-primary absolute top-2 right-2" />}
                </button>
              </div>
            </div>
          )}

          {type === "import" && (
            <div className="space-y-3">
              <Label htmlFor="file-upload">Sélectionner un Fichier</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                <input
                  id="file-upload"
                  type="file"
                  accept=".csv,.xlsx,.xls,.json"
                  onChange={handleImport}
                  className="hidden"
                  disabled={isProcessing}
                />
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-2">
                  <Upload className="h-12 w-12 text-muted-foreground" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Cliquez pour sélectionner un fichier</p>
                    <p className="text-xs text-muted-foreground">CSV, Excel ou JSON (Max 10 Mo)</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {isProcessing && (
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
              <span>Traitement en cours...</span>
            </div>
          )}
        </div>

        {type === "export" && (
          <DialogFooter>
            <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isProcessing}>
              Annuler
            </Button>
            <Button onClick={handleExport} disabled={isProcessing}>
              <Download className="mr-2 h-4 w-4" />
              Exporter
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
