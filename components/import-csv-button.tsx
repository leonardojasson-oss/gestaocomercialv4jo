"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Loader2, CheckCircle, XCircle, FileText } from 'lucide-react'

interface ImportCsvButtonProps {
  onImportSuccess: () => void
}

export function ImportCsvButton({ onImportSuccess }: ImportCsvButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [importStatus, setImportStatus] = useState&lt;"idle" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleImport = async () => {
    setLoading(true)
    setImportStatus("idle")
    setMessage("Iniciando importação do CSV...")

    try {
      // Simulate fetching and processing CSV data
      // In a real application, this would be a server action or API route
      // that reads the CSV file (e.g., from public/leads.csv or an upload)
      // and inserts it into the database.
      console.log("Simulating CSV import...")
      await new Promise((resolve) => setTimeout(resolve, 2000)) // Simulate delay

      // Mock success/failure
      const success = Math.random() > 0.1 // 90% chance of success
      if (success) {
        setImportStatus("success")
        setMessage("CSV importado com sucesso! Recarregando leads...")
        onImportSuccess() // Trigger data refresh in parent component
      } else {
        throw new Error("Falha simulada na importação do CSV.")
      }
    } catch (e: any) {
      console.error("Erro ao importar CSV:", e)
      setImportStatus("error")
      setMessage(`Erro ao importar CSV: ${e.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Button onClick={() => setIsOpen(true)} className="bg-blue-600 hover:bg-blue-700">
        <FileText className="mr-2 h-4 w-4" /> Importar CSV
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Importar Leads do CSV</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <p className="text-sm text-gray-700">
              Esta ação simula a importação de leads de um arquivo CSV. Em um ambiente real,
              você configuraria um endpoint para processar o upload de arquivos.
            </p>
            {message && (
              <div
                className={`col-span-full text-center text-sm ${
                  importStatus === "success" ? "text-green-600" : "text-red-600"
                }`}
              >
                {importStatus === "success" ? (
                  <CheckCircle className="inline mr-1 h-4 w-4" />
                ) : (
                  <XCircle className="inline mr-1 h-4 w-4" />
                )}
                {message}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsOpen(false)} disabled={loading}>
              Fechar
            </Button>
            <Button onClick={handleImport} disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Importando...
                </>
              ) : (
                "Iniciar Importação"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
