import { Sidebar } from "@/components/sidebar"
import { RiskBadge } from "@/components/risk-badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Home, ChevronRight, FileText, Download, Filter } from 'lucide-react'
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

const reports = [
  { 
    date: "02/01/2024", 
    url: "net0-bank.com", 
    type: "Phishing", 
    risk: "high" as const, 
    percentage: 95,
    status: "active"
  },
  { 
    date: "02/01/2024", 
    url: "amaz0n.com.br", 
    type: "Clone", 
    risk: "medium" as const, 
    percentage: 65,
    status: "resolved"
  },
  { 
    date: "01/01/2024", 
    url: "mercad0livre.net", 
    type: "Phishing", 
    risk: "high" as const, 
    percentage: 92,
    status: "active"
  },
  { 
    date: "31/12/2023", 
    url: "nub4nk.com.br", 
    type: "Clone", 
    risk: "medium" as const, 
    percentage: 70,
    status: "resolved"
  },
]

export default function RelatoriosPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      
      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8 space-y-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              <Home className="h-4 w-4" />
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground font-medium">Relatórios</span>
          </div>

          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-balance">Relatórios de Segurança</h1>
            <p className="text-muted-foreground mt-1">
              Visualize e exporte relatórios de todas as análises realizadas
            </p>
          </div>

          {/* Filters */}
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input 
                  placeholder="Buscar por URL..."
                  className="flex-1"
                />
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Reports Table */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Ocorrências Detectadas</CardTitle>
              <CardDescription>
                Histórico completo de sites suspeitos e maliciosos identificados
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>URL</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reports.map((report, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{report.date}</TableCell>
                        <TableCell className="font-mono text-sm">{report.url}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{report.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <RiskBadge level={report.risk} percentage={report.percentage} />
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={report.status === "active" ? "destructive" : "secondary"}
                          >
                            {report.status === "active" ? "Ativo" : "Resolvido"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Link href="/analise">
                              <Button variant="ghost" size="sm">
                                📊 Detalhes
                              </Button>
                            </Link>
                            <Button variant="ghost" size="sm">
                              📁 PDF
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Export Section */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Exportação de Dados</CardTitle>
              <CardDescription>
                Exporte os relatórios em diferentes formatos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-3">
                <Button size="lg" variant="outline" className="h-16">
                  <FileText className="h-5 w-5 mr-2" />
                  Gerar Relatório Mensal
                </Button>
                <Button size="lg" variant="outline" className="h-16">
                  <Download className="h-5 w-5 mr-2" />
                  Exportar Todos em CSV
                </Button>
                <Button size="lg" variant="outline" className="h-16">
                  <FileText className="h-5 w-5 mr-2" />
                  Exportar em PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
