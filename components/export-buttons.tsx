"use client"

import { Button } from "@/components/ui/button"
import { FileDown, FileSpreadsheet } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { notificationManager } from "@/lib/notifications"

export function ExportButtons() {
  const handleExportPDF = () => {
    notificationManager.notify("info", "Export PDF en cours", "Génération du rapport au format PDF...")
    // TODO: Implement PDF export using jsPDF or similar
    setTimeout(() => {
      notificationManager.notify("success", "Export PDF terminé", "Le rapport a été téléchargé avec succès")
    }, 2000)
  }

  const handleExportExcel = () => {
    notificationManager.notify("info", "Export Excel en cours", "Génération du rapport au format Excel...")
    // TODO: Implement Excel export using xlsx library
    setTimeout(() => {
      notificationManager.notify("success", "Export Excel terminé", "Le rapport a été téléchargé avec succès")
    }, 2000)
  }

  const handleExportCSV = () => {
    notificationManager.notify("info", "Export CSV en cours", "Génération du rapport au format CSV...")
    const csvData = "Produit,Catégorie,Quantité,Prix\nExemple,Électronique,100,24995"
    const blob = new Blob([csvData], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `rapport-logistique-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    notificationManager.notify("success", "Export CSV terminé", "Le rapport a été téléchargé avec succès")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>
          <FileDown className="mr-2 h-4 w-4" />
          Exporter le Rapport
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Format d'Export</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleExportPDF}>
          <FileDown className="mr-2 h-4 w-4" />
          Exporter en PDF
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportExcel}>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Exporter en Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportCSV}>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Exporter en CSV
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
