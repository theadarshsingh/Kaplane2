import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Info, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { KPI } from "@/types";
import { cn } from "@/lib/utils";

interface KPICardProps {
  kpi: KPI;
  className?: string;
}

export function KPICard({ kpi, className }: KPICardProps) {
  const getChangeIcon = () => {
    switch (kpi.changeType) {
      case 'positive':
        return <TrendingUp className="h-3 w-3 text-success" />;
      case 'negative':
        return <TrendingDown className="h-3 w-3 text-destructive" />;
      default:
        return <Minus className="h-3 w-3 text-muted-foreground" />;
    }
  };

  const getChangeColor = () => {
    switch (kpi.changeType) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <Card className={cn("shadow-sm hover:shadow-md transition-shadow", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
          {kpi.tooltip && (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="h-4 w-4 text-muted-foreground hover:text-foreground transition-colors" />
                </TooltipTrigger>
                <TooltipContent side="left" className="max-w-xs">
                  <p className="text-sm">{kpi.tooltip}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
        
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-bold tracking-tight">{kpi.value}</h3>
          {kpi.change && (
            <div className={cn("flex items-center gap-1 text-sm font-medium", getChangeColor())}>
              {getChangeIcon()}
              <span>{kpi.change}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}