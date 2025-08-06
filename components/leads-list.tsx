"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Edit, Trash2, Search, Filter } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Lead } from "@/app/page"

interface LeadsListProps {
  leads: Lead[]
  onEditLead: (lead: Lead) => void
  onDeleteLead: (id: string) => void
}

export function LeadsList({ leads, onEditLead, onDeleteLead }: LeadsListProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.nome_empresa?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.nome_contato?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.sdr?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.closer?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.arrematador?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.status?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || lead.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "GANHO":
        return "default" // Green-ish
      case "CONTRATO NA RUA":
        return "secondary" // Blue-ish
      case "REUNIÃO AGENDADA":
      case "REUNIÃO REALIZADA":
        return "outline" // Light blue/gray
      case "TENTANDO CONTATO":
      case "QUALIFICANDO":
        return "destructive" // Red-ish
      case "FOLLOW UP":
      case "FOLLOW INFINITO":
        return "default" // Yellow-ish
      case "DROPADO":
      case "NO-SHOW":
        return "secondary" // Darker red/gray
      default:
        return "outline"
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Lista de Leads</h2>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar leads..."
              className="pl-8 w-[200px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4 text-gray-400" />
              <SelectValue placeholder="Filtrar por Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Status</SelectItem>
              <SelectItem value="BACKLOG">BACKLOG</SelectItem>
              <SelectItem value="TENTANDO CONTATO">TENTANDO CONTATO</SelectItem>
              <SelectItem value="CONTATO AGENDADO">CONTATO AGENDADO</SelectItem>
              <SelectItem value="QUALIFICANDO">QUALIFICANDO</SelectItem>
              <SelectItem value="REUNIÃO AGENDADA">REUNIÃO AGENDADA</SelectItem>
              <SelectItem value="REUNIÃO">REUNIÃO</SelectItem>
              <SelectItem value="REUNIÃO REALIZADA">REUNIÃO REALIZADA</SelectItem>
              <SelectItem value="DÚVIDAS E FECHAMENTO">DÚVIDAS E FECHAMENTO</SelectItem>
              <SelectItem value="CONTRATO NA RUA">CONTRATO NA RUA</SelectItem>
              <SelectItem value="GANHO">GANHO</SelectItem>
              <SelectItem value="FOLLOW UP">FOLLOW UP</SelectItem>
              <SelectItem value="NO-SHOW">NO-SHOW</SelectItem>
              <SelectItem value="DROPADO">DROPADO</SelectItem>
              <SelectItem value="FOLLOW INFINITO">FOLLOW INFINITO</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table className="min-w-full divide-y divide-gray-200">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Empresa
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contato
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                SDR
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Closer
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Valor Lead
              </TableHead>
              <TableHead className="relative px-6 py-3">
                <span className="sr-only">Ações</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="bg-white divide-y divide-gray-200">
            {filteredLeads.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                  Nenhum lead encontrado.
                </TableCell>
              </TableRow>
            ) : (
              filteredLeads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {lead.nome_empresa}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {lead.nome_contato}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {lead.email}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {lead.sdr}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {lead.closer || "N/A"}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <Badge variant={getStatusVariant(lead.status || "BACKLOG")}>{lead.status}</Badge>
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    R$ {lead.valor_pago_lead?.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                  </TableCell>
                  <TableCell className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Abrir menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEditLead(lead)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => onDeleteLead(lead.id)}>
                          <Trash2 className="mr-2 h-4 w-4" />
                          Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
