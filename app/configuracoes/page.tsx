import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Home, ChevronRight, Save } from 'lucide-react'
import Link from "next/link"

export default function ConfiguracoesPage() {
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
            <span className="text-foreground font-medium">Configurações</span>
          </div>

          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-balance">Configurações</h1>
            <p className="text-muted-foreground mt-1">
              Gerencie as configurações da sua conta e preferências do sistema
            </p>
          </div>

          {/* Notification Settings */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Notificações</CardTitle>
              <CardDescription>
                Configure como você deseja receber alertas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-alerts">Alertas por E-mail</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba notificações quando sites suspeitos forem detectados
                  </p>
                </div>
                <Switch defaultChecked id="email-alerts" />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="weekly-report">Relatório Semanal</Label>
                  <p className="text-sm text-muted-foreground">
                    Resumo semanal de todas as atividades
                  </p>
                </div>
                <Switch defaultChecked id="weekly-report" />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="critical-only">Apenas Alertas Críticos</Label>
                  <p className="text-sm text-muted-foreground">
                    Receba apenas notificações de alto risco
                  </p>
                </div>
                <Switch id="critical-only" />
              </div>
            </CardContent>
          </Card>

          {/* API Settings */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Configurações de API</CardTitle>
              <CardDescription>
                Gerencie suas chaves de API e integrações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="api-key">Chave de API</Label>
                <Input 
                  id="api-key" 
                  type="password"
                  defaultValue="sk_live_••••••••••••••••"
                  className="font-mono"
                />
              </div>
              <Button variant="outline">
                Gerar Nova Chave
              </Button>
            </CardContent>
          </Card>

          {/* Monitoring Settings */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Configurações de Monitoramento</CardTitle>
              <CardDescription>
                Ajuste os parâmetros de detecção e análise
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="check-interval">Intervalo de Verificação (minutos)</Label>
                <Input 
                  id="check-interval" 
                  type="number"
                  defaultValue="15"
                  min="5"
                  max="60"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="similarity-threshold">Limite de Similaridade (%)</Label>
                <Input 
                  id="similarity-threshold" 
                  type="number"
                  defaultValue="80"
                  min="50"
                  max="100"
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button size="lg">
              <Save className="h-5 w-5 mr-2" />
              Salvar Configurações
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
