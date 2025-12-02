import { Sidebar } from "@/components/sidebar"
import { MetricCard } from "@/components/metric-card"
import { RiskBadge } from "@/components/risk-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Globe, AlertTriangle, Search, CheckCircle, Plus, FileText } from 'lucide-react'
import Link from "next/link"

const recentActivity = [
  { date: "02/01", url: "net0-bank.com", risk: "high" as const, percentage: 95 },
  { date: "02/01", url: "amaz0n.com.br", risk: "medium" as const, percentage: 65 },
  { date: "01/01", url: "mercad0livre.net", risk: "high" as const, percentage: 92 },
]

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8 space-y-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">Visão Geral</h1>
              <p className="text-muted-foreground mt-1">
                {new Date().toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
            <Link href="/analise">
              <Button size="lg">
                <Plus className="h-5 w-5 mr-2" />
                Nova Análise
              </Button>
            </Link>
          </div>

          {/* Metrics Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard 
              title="Domínios Monitorados" 
              value={15} 
              icon={Globe}
              iconColor="text-primary"
            />
            <MetricCard 
              title="Sites Suspeitos" 
              value={3} 
              icon={AlertTriangle}
              iconColor="text-destructive"
            />
            <MetricCard 
              title="Análises Hoje" 
              value={12} 
              icon={Search}
              iconColor="text-primary"
            />
            <MetricCard 
              title="Status Serviço" 
              value="Ativo" 
              icon={CheckCircle}
              iconColor="text-success"
            />
          </div>

          {/* Quick Actions */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <Link href="/analise" className="block">
                  <Button variant="outline" className="w-full h-20 text-lg" size="lg">
                    <Search className="h-6 w-6 mr-2" />
                    Nova Análise de URL
                  </Button>
                </Link>
                <Link href="/dominios" className="block">
                  <Button variant="outline" className="w-full h-20 text-lg" size="lg">
                    <Globe className="h-6 w-6 mr-2" />
                    Adicionar Domínio
                  </Button>
                </Link>
                <Link href="/relatorios" className="block">
                  <Button variant="outline" className="w-full h-20 text-lg" size="lg">
                    <FileText className="h-6 w-6 mr-2" />
                    Gerar Relatório
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Atividade Recente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>URL</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentActivity.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.date}</TableCell>
                        <TableCell className="font-mono text-sm">{item.url}</TableCell>
                        <TableCell>
                          <RiskBadge level={item.risk} percentage={item.percentage} />
                        </TableCell>
                        <TableCell className="text-right">
                          <Link href="/analise">
                            <Button variant="ghost" size="sm">Detalhes</Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
