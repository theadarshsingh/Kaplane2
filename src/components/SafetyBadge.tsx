import { Badge } from "@/components/ui/badge";
import { getSafetyColor, formatPercentage } from "@/data/sampleData";
import { cn } from "@/lib/utils";

interface SafetyBadgeProps {
  percentage: number;
  className?: string;
}

export function SafetyBadge({ percentage, className }: SafetyBadgeProps) {
  const safetyColor = getSafetyColor(percentage);
  
  const getVariantClass = () => {
    if (percentage >= 95) return "bg-capacity-safe-bg text-capacity-safe border-capacity-safe/20";
    if (percentage >= 80) return "bg-capacity-warning-bg text-capacity-warning border-capacity-warning/20";
    return "bg-capacity-critical-bg text-capacity-critical border-capacity-critical/20";
  };

  return (
    <Badge 
      variant="outline" 
      className={cn(
        "font-medium",
        getVariantClass(),
        className
      )}
    >
      {formatPercentage(percentage)}
    </Badge>
  );
}