"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Lead } from "@/app/page"
import { format } from 'date-fns'

interface CommissionControlProps {
  leads: Lead[]
}

export function CommissionControl({ leads }: CommissionControlProps) {
  const [sdrFilter, setSdrFilter] = useState("all")
  const [closerFilter, setCloserFilter] = useState("all")
  const [statusComissaoFilter, setStatusComissaoFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const sdrs = Array.from(new Set(leads.map(lead => lead.sdr).filter(Boolean))) as string[]
  const closers = Array.from(new Set(leads.map(lead => lead.closer).filter(Boolean))) as string[]
  const commissionStatuses = Array.from(new Set(leads.map(lead => lead.status_comissao).filter(Boolean))) as string[]

  const filteredLeads = leads.filter(lead => {
    const matchesSdr = sdrFilter === "all" || lead.sdr === sdrFilter
    const matchesCloser = closerFilter === "all" || lead.closer === closerFilter
    const matchesStatusComissao = statusComissaoFilter === "all" || lead.status_comissao === statusComissaoFilter
    const matchesSearch =
      lead.nome_empresa?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.nome_contato?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesSdr && matchesCloser && matchesStatusComissao && matchesSearch
  })

  const totalComissaoSDR = filteredLeads.reduce((sum, lead) => sum + (lead.comissao_sdr || 0), 0)
  const totalComissaoCloser = filteredLeads.reduce((sum, lead) => sum + (lead.comissao_closer || 0), 0)

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-gray-900">Controle de Comissões</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="flex-1">
            <Label htmlFor="sdr-filter">Filtrar por SDR</Label>
            <Select value={sdrFilter} onValueChange={setSdrFilter}>
              <SelectTrigger id="sdr-filter">
                <SelectValue placeholder="Todos os SDRs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os SDRs</SelectItem>
                {sdrs.map(sdr => <SelectItem key={sdr} value={sdr}>{sdr}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label htmlFor="closer-filter">Filtrar por Closer</Label>
            <Select value={closerFilter} onValueChange={setCloserFilter}>
              <SelectTrigger id="closer-filter">
                <SelectValue placeholder="Todos os Closers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Closers</SelectItem>
                {closers.map(closer => <SelectItem key={closer} value={closer}>{closer}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label htmlFor="status-comissao-filter">Status da Comissão</Label>
            <Select value={statusComissaoFilter} onValueChange={setStatusComissaoFilter}>
              <SelectTrigger id="status-comissao-filter">
                <SelectValue placeholder="Todos os Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                {commissionStatuses.map(status => <SelectItem key={status} value={status}>{status}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label htmlFor="search-term">Buscar Lead</Label>
            <Input
              id="search-term"
              placeholder="Nome da empresa, contato, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardContent className="p-4">
              <p className="text-sm font-medium text-gray-600">Total Comissão SDR</p>
              <p className="text-2xl font-bold text-gray-900">
                R$ {totalComissaoSDR.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-purple-500">
            <CardContent className="p-4">
              <p className="text-sm font-medium text-gray-600">Total Comissão Closer</p>
              <p className="text-2xl font-bold text-gray-900">
                R$ {totalComissaoCloser.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>SDR</TableHead>
                <TableHead>Closer</TableHead>
                <TableHead>Valor Venda</TableHead>
                <TableHead>Data Venda</TableHead>
                <TableHead>Comissão SDR</TableHead>
                <TableHead>Comissão Closer</TableHead>
                <TableHead>Status Comissão</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    Nenhuma comissão encontrada com os filtros aplicados.
                  </TableCell>
                </TableRow>
              ) : (
                filteredLeads.map(lead => (
                  <TableRow key={lead.id}>
                    <TableCell className="font-medium">{lead.nome_empresa}</TableCell>
                    <TableCell>{lead.sdr}</TableCell>
                    <TableCell>{lead.closer || "N/A"}</TableCell>
                    <TableCell>R$ {lead.valor_venda?.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) || "0,00"}</TableCell>
                    <TableCell>{lead.data_venda ? format(new Date(lead.data_venda), 'dd/MM/yyyy') : "N/A"}</TableCell>
                    <TableCell>R$ {lead.comissao_sdr?.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) || "0,00"}</TableCell>
                    <TableCell>R$ {lead.comissao_closer?.toLocaleString("pt-BR", { minimumFractionDigits: 2 }) || "0,00"}</TableCell>
                    <TableCell>{lead.status_comissao || "PENDENTE"}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </div>
  )
}
