"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lead } from "@/app/page"

interface MetasControlProps {
  leads: Lead[]
}

export function MetasControl({ leads }: MetasControlProps) {
  const [sdrFilter, setSdrFilter] = useState("all")
  const [closerFilter, setCloserFilter] = useState("all")
  const [monthFilter, setMonthFilter] = useState("all")
  const [yearFilter, setYearFilter] = useState(new Date().getFullYear().toString())

  // Mock de metas (você pode buscar isso de um banco de dados real)
  const [metas, setMetas] = useState({
    leadsQualificados: 50,
    reunioesAgendadas: 30,
    reunioesRealizadas: 20,
    propostasEnviadas: 15,
    vendasFechadas: 10,
    valorVendas: 50000,
  })

  const sdrs = Array.from(new Set(leads.map(lead => lead.sdr).filter(Boolean))) as string[]
  const closers = Array.from(new Set(leads.map(lead => lead.closer).filter(Boolean))) as string[]
  const years = Array.from(new Set(leads.map(lead => new Date(lead.created_at || "").getFullYear().toString()).filter(y => !isNaN(parseInt(y))))).sort((a, b) => parseInt(b) - parseInt(a))
  const months = [
    { value: "all", label: "Todos os Meses" },
    { value: "0", label: "Janeiro" }, { value: "1", label: "Fevereiro" },
    { value: "2", label: "Março" }, { value: "3", label: "Abril" },
    { value: "4", label: "Maio" }, { value: "5", label: "Junho" },
    { value: "6", label: "Julho" }, { value: "7", label: "Agosto" },
    { value: "8", label: "Setembro" }, { value: "9", label: "Outubro" },
    { value: "10", label: "Novembro" }, { value: "11", label: "Dezembro" },
  ]

  const filteredLeads = leads.filter(lead => {
    const leadDate = lead.created_at ? new Date(lead.created_at) : null
    const matchesMonth = monthFilter === "all" || (leadDate && leadDate.getMonth().toString() === monthFilter)
    const matchesYear = yearFilter === "all" || (leadDate && leadDate.getFullYear().toString() === yearFilter)
    const matchesSdr = sdrFilter === "all" || lead.sdr === sdrFilter
    const matchesCloser = closerFilter === "all" || lead.closer === closerFilter

    return matchesMonth && matchesYear && matchesSdr && matchesCloser
  })

  // Calcular o progresso atual
  const leadsQualificadosAtual = filteredLeads.filter(lead => ["QUALIFICANDO", "REUNIÃO AGENDADA", "REUNIÃO REALIZADA", "PROPOSTA ENVIADA", "NEGOCIAÇÃO", "CONTRATO NA RUA", "GANHO"].includes(lead.status || "")).length
  const reunioesAgendadasAtual = filteredLeads.filter(lead => lead.reuniao_agendada).length
  const reunioesRealizadasAtual = filteredLeads.filter(lead => lead.reuniao_realizada).length
  const propostasEnviadasAtual = filteredLeads.filter(lead => lead.status === "PROPOSTA ENVIADA").length
  const vendasFechadasAtual = filteredLeads.filter(lead => lead.status === "GANHO").length
  const valorVendasAtual = filteredLeads.filter(lead => lead.status === "GANHO").reduce((sum, lead) => sum + (lead.valor_venda || 0), 0)

  const calculateProgress = (current: number, target: number) => {
    if (target === 0) return 0
    return Math.min(100, (current / target) * 100)
  }

  const handleMetaChange = (key: keyof typeof metas, value: string) => {
    setMetas(prev => ({
      ...prev,
      [key]: parseFloat(value) || 0
    }))
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-gray-900">Controle de Metas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="flex-1">
            <Label htmlFor="month-filter">Mês</Label>
            <Select value={monthFilter} onValueChange={setMonthFilter}>
              <SelectTrigger id="month-filter">
                <SelectValue placeholder="Todos os Meses" />
              </SelectTrigger>
              <SelectContent>
                {months.map(month => <SelectItem key={month.value} value={month.value}>{month.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label htmlFor="year-filter">Ano</Label>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger id="year-filter">
                <SelectValue placeholder="Todos os Anos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Anos</SelectItem>
                {years.map(year => <SelectItem key={year} value={year}>{year}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label htmlFor="sdr-filter">SDR</Label>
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
            <Label htmlFor="closer-filter">Closer</Label>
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Leads Qualificados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl font-bold">{leadsQualificadosAtual}</span>
                <Input
                  type="number"
                  value={metas.leadsQualificados}
                  onChange={(e) => handleMetaChange("leadsQualificados", e.target.value)}
                  className="w-24 text-right"
                />
              </div>
              <Progress value={calculateProgress(leadsQualificadosAtual, metas.leadsQualificados)} className="h-2" />
              <p className="text-sm text-gray-500 mt-1">Meta: {metas.leadsQualificados}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Reuniões Agendadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl font-bold">{reunioesAgendadasAtual}</span>
                <Input
                  type="number"
                  value={metas.reunioesAgendadas}
                  onChange={(e) => handleMetaChange("reunioesAgendadas", e.target.value)}
                  className="w-24 text-right"
                />
              </div>
              <Progress value={calculateProgress(reunioesAgendadasAtual, metas.reunioesAgendadas)} className="h-2" />
              <p className="text-sm text-gray-500 mt-1">Meta: {metas.reunioesAgendadas}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Reuniões Realizadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl font-bold">{reunioesRealizadasAtual}</span>
                <Input
                  type="number"
                  value={metas.reunioesRealizadas}
                  onChange={(e) => handleMetaChange("reunioesRealizadas", e.target.value)}
                  className="w-24 text-right"
                />
              </div>
              <Progress value={calculateProgress(reunioesRealizadasAtual, metas.reunioesRealizadas)} className="h-2" />
              <p className="text-sm text-gray-500 mt-1">Meta: {metas.reunioesRealizadas}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Propostas Enviadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl font-bold">{propostasEnviadasAtual}</span>
                <Input
                  type="number"
                  value={metas.propostasEnviadas}
                  onChange={(e) => handleMetaChange("propostasEnviadas", e.target.value)}
                  className="w-24 text-right"
                />
              </div>
              <Progress value={calculateProgress(propostasEnviadasAtual, metas.propostasEnviadas)} className="h-2" />
              <p className="text-sm text-gray-500 mt-1">Meta: {metas.propostasEnviadas}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Vendas Fechadas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl font-bold">{vendasFechadasAtual}</span>
                <Input
                  type="number"
                  value={metas.vendasFechadas}
                  onChange={(e) => handleMetaChange("vendasFechadas", e.target.value)}
                  className="w-24 text-right"
                />
              </div>
              <Progress value={calculateProgress(vendasFechadasAtual, metas.vendasFechadas)} className="h-2" />
              <p className="text-sm text-gray-500 mt-1">Meta: {metas.vendasFechadas}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Valor de Vendas (R$)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <span className="text-2xl font-bold">
                  {valorVendasAtual.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                </span>
                <Input
                  type="number"
                  value={metas.valorVendas}
                  onChange={(e) => handleMetaChange("valorVendas", e.target.value)}
                  className="w-24 text-right"
                />
              </div>
              <Progress value={calculateProgress(valorVendasAtual, metas.valorVendas)} className="h-2" />
              <p className="text-sm text-gray-500 mt-1">
                Meta: {metas.valorVendas.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
              </p>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </div>
  )
}
