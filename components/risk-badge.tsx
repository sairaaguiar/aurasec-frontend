import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type RiskLevel = "high" | "medium" | "low"

interface RiskBadgeProps {
  level: RiskLevel
  percentage: number
}

export function RiskBadge({ level, percentage }: RiskBadgeProps) {
  const config = {
    high: {
      label: "Alto Risco",
      color: "bg-destructive text-destructive-foreground",
      icon: "🔴",
    },
    medium: {
      label: "Suspeito",
      color: "bg-warning text-warning-foreground",
      icon: "🟡",
    },
    low: {
      label: "Limpo",
      color: "bg-success text-success-foreground",
      icon: "🟢",
    },
  }

  const { label, color, icon } = config[level]

  return (
    <Badge className={cn("font-medium", color)}>
      {icon} {label} - {percentage}%
    </Badge>
  )
}
