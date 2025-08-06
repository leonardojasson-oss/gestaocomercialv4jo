"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Lead } from "@/app/page"

interface SalesTrackingProps {
  leads: Lead[]
}

export function SalesTracking({ leads }: SalesTrackingProps) {
  const [timeframe, setTimeframe] = useState("all")
  const [sdrFilter, setSdrFilter] = useState("all")
  const [closerFilter, setCloserFilter] = useState("all")

  const sdrs = Array.from(new Set(leads.map(lead => lead.sdr).filter(Boolean))) as string[]
  const closers = Array.from(new Set(leads.map(lead => lead.closer).filter(Boolean))) as string[]

  const filteredLeads = leads.filter(lead => {
    const leadDate = lead.data_venda ? new Date(lead.data_venda) : null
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

  // Data for Sales Funnel
  const totalLeads = filteredLeads.length
  const qualifiedLeads = filteredLeads.filter(lead => ["QUALIFICANDO", "REUNIÃO AGENDADA", "REUNIÃO REALIZADA", "PROPOSTA ENVIADA", "NEGOCIAÇÃO", "CONTRATO NA RUA", "GANHO"].includes(lead.status || "")).length
  const meetingsScheduled = filteredLeads.filter(lead => lead.reuniao_agendada).length
  const meetingsHeld = filteredLeads.filter(lead => lead.reuniao_realizada).length
  const proposalsSent = filteredLeads.filter(lead => lead.status === "PROPOSTA ENVIADA").length
  const closedWon = filteredLeads.filter(lead => lead.status === "GANHO").length

  const funnelData = [
    { name: "Total Leads", value: totalLeads },
    { name: "Leads Qualificados", value: qualifiedLeads },
    { name: "Reuniões Agendadas", value: meetingsScheduled },
    { name: "Reuniões Realizadas", value: meetingsHeld },
    { name: "Propostas Enviadas", value: proposalsSent },
    { name: "Fechados Ganhos", value: closedWon },
  ]

  // Data for Sales by SDR/Closer
  const salesBySdr = sdrs.map(sdr => ({
    name: sdr,
    sales: filteredLeads.filter(lead => lead.sdr === sdr && lead.status === "GANHO").reduce((sum, lead) => sum + (lead.valor_venda || 0), 0)
  }))

  const salesByCloser = closers.map(closer => ({
    name: closer,
    sales: filteredLeads.filter(lead => lead.closer === closer && lead.status === "GANHO").reduce((sum, lead) => sum + (lead.valor_venda || 0), 0)
  }))

  // Data for Status Distribution
  const statusCounts = filteredLeads.reduce((acc, lead) => {
    acc[lead.status || "N/A"] = (acc[lead.status || "N/A"] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const statusDistributionData = Object.keys(statusCounts).map(status => ({
    name: status,
    value: statusCounts[status]
  }))

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#d0ed57', '#a4de6c', '#8dd1e1'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 bg-white rounded-lg shadow-sm">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-900">Acompanhamento de Vendas</CardTitle>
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

      <Card>
        <CardHeader>
          <CardTitle>Funil de Vendas</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={funnelData} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={120} />
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vendas por SDR</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesBySdr} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`} />
              <Legend />
              <Bar dataKey="sales" fill="#82ca9d" name="Vendas (R$)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vendas por Closer</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesByCloser} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: number) => `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`} />
              <Legend />
              <Bar dataKey="sales" fill="#ffc658" name="Vendas (R$)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Distribuição de Status de Leads</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
              >
                {statusDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
