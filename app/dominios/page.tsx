"use client"

import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Home, ChevronRight, Globe, SettingsIcon, Plus, CheckCircle } from 'lucide-react'
import Link from "next/link"

const domains = [
  {
    name: "mercadolivre.com.br",
    status: "active",
    lastCheck: "Hoje, 14:30",
    clonesDetected: 2,
  },
  {
    name: "mercado-pago.com",
    status: "active",
    lastCheck: "Hoje, 14:25",
    clonesDetected: 0,
  },
  {
    name: "nubank.com.br",
    status: "active",
    lastCheck: "Hoje, 14:20",
    clonesDetected: 1,
  },
]

export default function DominiosPage() {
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
            <span className="text-foreground font-medium">Domínios Monitorados</span>
          </div>

          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-balance">Domínios Monitorados</h1>
            <p className="text-muted-foreground mt-1">
              Gerencie os domínios que estão sendo monitorados para detecção de clones
            </p>
          </div>

          {/* Add Domain */}
          <Card className="shadow-md">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Input 
                    placeholder="Adicionar novo domínio... (ex: meusite.com.br)"
                    className="h-12"
                  />
                </div>
                <Button size="lg" className="sm:w-auto">
                  <Plus className="h-5 w-5 mr-2" />
                  Adicionar Domínio
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Domains List */}
          <div className="space-y-4">
            {domains.map((domain, index) => (
              <Card key={index} className="shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <Globe className="h-5 w-5 text-primary" />
                        <CardTitle className="text-xl font-mono">{domain.name}</CardTitle>
                      </div>
                      <CardDescription className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        Status: Monitorando ativamente
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="border-success text-success w-fit">
                      ✅ Ativo
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Última Verificação</p>
                      <p className="text-lg font-semibold mt-1">{domain.lastCheck}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Sites Clonados Detectados</p>
                      <p className="text-lg font-semibold mt-1">
                        {domain.clonesDetected}
                        {domain.clonesDetected > 0 && (
                          <span className="text-destructive ml-2">⚠️</span>
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Intervalo de Verificação</p>
                      <p className="text-lg font-semibold mt-1">15 minutos</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Próxima Verificação</p>
                      <p className="text-lg font-semibold mt-1">Em 8 min</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <div className="flex items-center gap-3">
                      <Switch defaultChecked id={`monitor-${index}`} />
                      <label 
                        htmlFor={`monitor-${index}`}
                        className="text-sm font-medium cursor-pointer"
                      >
                        Monitoramento ativo
                      </label>
                    </div>
                    <Button variant="outline" className="sm:ml-auto">
                      <SettingsIcon className="h-4 w-4 mr-2" />
                      Configurar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
