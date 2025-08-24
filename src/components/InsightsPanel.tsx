import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Target,
  ExternalLink,
  Lightbulb
} from "lucide-react";

interface InsightsPanelProps {
  className?: string;
}

interface Insight {
  id: string;
  type: 'warning' | 'positive' | 'neutral' | 'critical';
  title: string;
  description: string;
  action?: {
    label: string;
    href?: string;
  };
}

const insights: Insight[] = [
  {
    id: '1',
    type: 'warning',
    title: 'UKI MID Safety Below Target',
    description: 'UKI MID segment at 78% safety, down 9 pts vs. last month. 3 reps below 60% threshold.',
    action: {
      label: 'View Reps',
      href: '/?filter=uki-mid'
    }
  },
  {
    id: '2',
    type: 'critical',
    title: 'New Hire Ramp Risk',
    description: 'James Wilson (UKI MID AE) at 72% safety - consider additional enablement or quota adjustment.',
    action: {
      label: 'Manager Action',
      href: '/manager?rep=rep-006'
    }
  },
  {
    id: '3',
    type: 'positive',
    title: 'BENELUX Outperforming',
    description: 'BENELUX at 95% safety, highest across all markets. Anna Janssen contributing strongly.',
    action: {
      label: 'View Details'
    }
  },
  {
    id: '4',
    type: 'neutral',
    title: 'Seasonality Impact',
    description: 'August seasonality reducing capacity by ~22% vs. peak months. Consider September hiring acceleration.',
    action: {
      label: 'Predictive View',
      href: '/predictive'
    }
  },
  {
    id: '5',
    type: 'warning',
    title: 'Territory Imbalance',
    description: 'DACH segment has 33% of targets but 27% of capacity. Consider territory rebalancing.',
    action: {
      label: 'Territory Analysis'
    }
  }
];

export function InsightsPanel({ className }: InsightsPanelProps) {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'critical':
      case 'warning':
        return <AlertTriangle className="h-4 w-4" />;
      case 'positive':
        return <TrendingUp className="h-4 w-4" />;
      case 'neutral':
      default:
        return <Lightbulb className="h-4 w-4" />;
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'warning':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'positive':
        return 'text-success bg-success/10 border-success/20';
      case 'neutral':
      default:
        return 'text-primary bg-primary/10 border-primary/20';
    }
  };

  return (
    <Card className={`shadow-sm ${className}`}>
      <CardHeader className="border-b">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          AI Insights
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="space-y-0">
          {insights.map((insight, index) => (
            <div 
              key={insight.id} 
              className={`p-4 ${index !== insights.length - 1 ? 'border-b' : ''} hover:bg-muted/25 transition-colors`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-1.5 rounded-md border ${getInsightColor(insight.type)}`}>
                  {getInsightIcon(insight.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {insight.description}
                  </p>
                  
                  {insight.action && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-7 text-xs"
                      asChild={!!insight.action.href}
                    >
                      {insight.action.href ? (
                        <a href={insight.action.href} className="flex items-center gap-1">
                          {insight.action.label}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span>{insight.action.label}</span>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Quick Links Footer */}
        <div className="p-4 border-t bg-muted/25">
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="h-7 text-xs" asChild>
              <a href="/targets">Open Targets</a>
            </Button>
            <Button variant="outline" size="sm" className="h-7 text-xs" asChild>
              <a href="/predictive">Scenario Studio</a>
            </Button>
            <Button variant="outline" size="sm" className="h-7 text-xs" asChild>
              <a href="/manager">Manager Actions</a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}