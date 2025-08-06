"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Lead } from "@/app/page"

interface DashboardAnalyticsProps {
  leads: Lead[]
}

export function DashboardAnalytics({ leads }: DashboardAnalyticsProps) {
  const [timeframe, setTimeframe] = useState("all")
  const [sdrFilter, setSdrFilter] = useState("all")
  const [closerFilter, setCloserFilter] = useState("all")

  const sdrs = Array.from(new Set(leads.map(lead => lead.sdr).filter(Boolean))) as string[]
  const closers = Array.from(new Set(leads.map(lead => lead.closer).filter(Boolean))) as string[]

  const filteredLeads = leads.filter(lead => {
    const leadDate = lead.created_at ? new Date(lead.created_at) : null
    const now = new Date()

    let matchesTimeframe = true
    if (timeframe === "month" && leadDate) {
      matchesTimeframe = leadDate.getMonth() === now.getMonth() && leadDate.getFullYear() === now.getFullYear()
    } else if (timeframe === "quarter" && leadDate) {
      const currentQuarter = Math.floor(now.getMonth() / 3)
      const leadQuarter = Math.floor(leadDate.getMonth() / 3)
      matchesTimeframe = leadQuarter === currentQuarter && leadDate.getFullYear() === now.getFullYear()
    } else if (timeframe === "year" && leadDate) {
      matchesTimeframe = leadDate.getFullYear() === now.getFullYear()
    }

    const matchesSdr = sdrFilter === "all" || lead.sdr === sdrFilter
    const matchesCloser = closerFilter === "all" || lead.closer === closerFilter

    return matchesTimeframe && matchesSdr && matchesCloser
  })

  // Funil de Vendas
  const totalLeads = filteredLeads.length
  const leadsQualificados = filteredLeads.filter(lead => ["QUALIFICANDO", "REUNIÃO AGENDADA", "REUNIÃO REALIZADA", "PROPOSTA ENVIADA", "NEGOCIAÇÃO", "CONTRATO NA RUA", "GANHO"].includes(lead.status || "")).length
  const reunioesAgendadas = filteredLeads.filter(lead => lead.reuniao_agendada).length
  const reunioesRealizadas = filteredLeads.filter(lead => lead.reuniao_realizada).length
  const propostasEnviadas = filteredLeads.filter(lead => lead.status === "PROPOSTA ENVIADA").length
  const fechadosGanhos = filteredLeads.filter(lead => lead.status === "GANHO").length
  const fechadosPerdidos = filteredLeads.filter(lead => ["PERDIDO", "DROPADO", "NO-SHOW"].includes(lead.status || "")).length

  const funnelData = [
    { name: "Total Leads", value: totalLeads, fill: "#4299E1" }, // Blue
    { name: "Leads Qualificados", value: leadsQualificados, fill: "#38B2AC" }, // Teal
    { name: "Reuniões Agendadas", value: reunioesAgendadas, fill: "#667EEA" }, // Indigo
    { name: "Reuniões Realizadas", value: reunioesRealizadas, fill: "#9F7AEA" }, // Purple
    { name: "Propostas Enviadas", value: propostasEnviadas, fill: "#D53F8C" }, // Pink
    { name: "Fechados Ganhos", value: fechadosGanhos, fill: "#48BB78" }, // Green
    { name: "Fechados Perdidos", value: fechadosPerdidos, fill: "#F56565" }, // Red
  ]

  // Leads por Origem
  const leadsByOrigin = filteredLeads.reduce((acc, lead) => {
    acc[lead.tipo_lead || "Outro"] = (acc[lead.tipo_lead || "Outro"] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  const leadsByOriginData = Object.keys(leadsByOrigin).map(origin => ({
    name: origin,
    value: leadsByOrigin[origin],
  }))
  const COLORS_ORIGIN = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  // Vendas por Mês (últimos 6 meses)
  const salesByMonth = Array(6).fill(0).map((_, i) => {
    const d = new Date()
    d.setMonth(d.getMonth() - i)
    return {
      month: d.toLocaleString('default', { month: 'short', year: '2-digit' }),
      value: 0,
      date: d,
    }
  }).reverse() // Reverse to show chronologically

  filteredLeads.forEach(lead => {
    if (lead.status === "GANHO" && lead.data_venda) {
      const saleDate = new Date(lead.data_venda)
      salesByMonth.forEach(monthData => {
        if (saleDate.getMonth() === monthData.date.getMonth() && saleDate.getFullYear() === monthData.date.getFullYear()) {
          monthData.value += (lead.valor_venda || 0)
        }
      })
    }
  })

  // Conversão por Etapa (simplificado)
  const conversionData = [
    { name: "Lead para Qualificado", rate: totalLeads > 0 ? (leadsQualificados / totalLeads) * 100 : 0 },
    { name: "Qualificado para Reunião", rate: leadsQualificados > 0 ? (reunioesAgendadas / leadsQualificados) * 100 : 0 },
    { name: "Reunião para Proposta", rate: reunioesRealizadas > 0 ? (propostasEnviadas / reunioesRealizadas) * 100 : 0 },
    { name: "Proposta para Venda", rate: propostasEnviadas > 0 ? (fechadosGanhos / propostasEnviadas) * 100 : 0 },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 bg-white rounded-lg shadow-sm">
      {/* Filtros */}
      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900">Dashboard & Analytics</CardTitle>
          <CardDescription>Visão geral do desempenho de leads e vendas.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <Label htmlFor="timeframe-filter">Período</Label>
            <Select value={timeframe} onValueChange={setTimeframe}>
              <SelectTrigger id="timeframe-filter">
                <SelectValue placeholder="Filtrar por período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todo o Período</SelectItem>
                <SelectItem value="month">Mês Atual</SelectItem>
                <SelectItem value="quarter">Trimestre Atual</SelectItem>
                <SelectItem value="year">Ano Atual</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
        </CardContent>
      </Card>

      {/* Funil de Vendas */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Funil de Vendas</CardTitle>
          <CardDescription>Número de leads em cada etapa do funil.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={funnelData} layout="vertical" margin={{ left: 80, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Leads por Origem */}
      <Card>
        <CardHeader>
          <CardTitle>Leads por Origem</CardTitle>
          <CardDescription>Distribuição de leads por canal de aquisição.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={leadsByOriginData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                dataKey="value"
                nameKey="name"
              >
                {leadsByOriginData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS_ORIGIN[index % COLORS_ORIGIN.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Vendas por Mês */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Vendas Fechadas por Mês</CardTitle>
          <CardDescription>Valor total de vendas fechadas nos últimos 6 meses.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesByMonth} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}`} />
              <Tooltip formatter={(value: number) => [`R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, 'Vendas']} />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#8884d8" activeDot={{ r: 8 }} name="Vendas" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Taxa de Conversão por Etapa */}
      <Card>
        <CardHeader>
          <CardTitle>Taxa de Conversão por Etapa</CardTitle>
          <CardDescription>Percentual de leads que avançam em cada etapa.</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-15} textAnchor="end" height={60} />
              <YAxis formatter={(value: number) => `${value.toFixed(0)}%`} />
              <Tooltip formatter={(value: number) => [`${value.toFixed(2)}%`, 'Taxa de Conversão']} />
              <Bar dataKey="rate" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
