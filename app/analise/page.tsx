"use client"

import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Search, ChevronRight, Home, Shield, AlertTriangle, CheckCircle, Calendar, Globe, Lock, FileCode } from 'lucide-react'
import Link from "next/link"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function AnalisePage() {
  const [url, setUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowResults(true)
    }, 2000)
  }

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
            <span className="text-foreground font-medium">Análise de URL</span>
          </div>

          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-balance">Analisar URL Suspeita</h1>
            <p className="text-muted-foreground mt-1">
              Insira a URL para verificar se é um site clonado ou malicioso
            </p>
          </div>

          {/* Input Card */}
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle>URL para Análise</CardTitle>
              <CardDescription>
                Analisaremos domínio, SSL, similaridade e reputação
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="url">Cole a URL para análise</Label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://exemplo-suspeito.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="h-14 text-lg"
                />
              </div>
              <Button 
                size="lg" 
                className="w-full h-14 text-lg"
                onClick={handleAnalyze}
                disabled={!url || isAnalyzing}
              >
                <Search className="h-5 w-5 mr-2" />
                {isAnalyzing ? "Analisando..." : "Analisar Site"}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {showResults && (
            <div className="space-y-6 animate-fade-in">
              {/* Risk Score */}
              <Card className="shadow-md border-destructive">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-2xl">Resultado da Análise</CardTitle>
                      <CardDescription>Análise completa de segurança</CardDescription>
                    </div>
                    <div className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg font-bold text-xl">
                      🔴 MALICIOSO
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Nível de Risco</span>
                      <span className="text-2xl font-bold text-destructive">95%</span>
                    </div>
                    <Progress value={95} className="h-3 [&>div]:bg-destructive" />
                  </div>
                </CardContent>
              </Card>

              {/* Metrics Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-success/10">
                        <Calendar className="h-5 w-5 text-success" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Data de Criação</p>
                        <p className="text-lg font-bold">15/02/2023</p>
                        <p className="text-xs text-success">🟢 1 ano de idade</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-success/10">
                        <Globe className="h-5 w-5 text-success" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Endereço IP</p>
                        <p className="text-lg font-bold font-mono">192.168.1.1</p>
                        <p className="text-xs text-success">🟢 Limpo no AbuseIPDB</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-success/10">
                        <Lock className="h-5 w-5 text-success" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Certificado SSL</p>
                        <p className="text-lg font-bold">✅ Válido</p>
                        <p className="text-xs text-muted-foreground">Let's Encrypt</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-destructive/10">
                        <FileCode className="h-5 w-5 text-destructive" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Similaridade HTML</p>
                        <p className="text-lg font-bold">92%</p>
                        <p className="text-xs text-destructive">🔴 Alta similaridade</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-warning/10">
                        <AlertTriangle className="h-5 w-5 text-warning" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Blacklists</p>
                        <p className="text-lg font-bold">3 listagens</p>
                        <p className="text-xs text-warning">⚠️ Listado em múltiplas fontes</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-destructive/10">
                        <Shield className="h-5 w-5 text-destructive" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-medium text-muted-foreground">Avaliação Geral</p>
                        <p className="text-lg font-bold">MALICIOSO</p>
                        <p className="text-xs text-destructive">🔴 Alto risco de phishing</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="flex-1">
                  <FileCode className="h-5 w-5 mr-2" />
                  Salvar Relatório
                </Button>
                <Button size="lg" variant="outline" className="flex-1">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Emitir Alerta
                </Button>
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="flex-1"
                  onClick={() => {
                    setShowResults(false)
                    setUrl("")
                  }}
                >
                  <Search className="h-5 w-5 mr-2" />
                  Nova Análise
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
