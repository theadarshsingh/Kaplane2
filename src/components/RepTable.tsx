import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, ArrowUpDown } from "lucide-react";
import { SafetyBadge } from "./SafetyBadge";
import { sampleReps, sampleCapacityData, sampleTargets, formatCurrency } from "@/data/sampleData";
import { cn } from "@/lib/utils";

interface RepTableProps {
  className?: string;
}

export function RepTable({ className }: RepTableProps) {
  // Combine data for table display
  const tableData = sampleReps.map(rep => {
    const capacity = sampleCapacityData.find(c => c.repId === rep.id);
    const target = sampleTargets.find(t => t.repId === rep.id);
    
    return {
      ...rep,
      capacity: capacity?.capacity || 0,
      safetyPercentage: capacity?.safetyPercentage || 0,
      target: target?.monthlyTarget || 0,
      contribution: capacity ? (capacity.capacity / 355800 * 100) : 0 // percentage of total capacity
    };
  });

  const getSeniorityBadgeColor = (seniority: string) => {
    switch (seniority) {
      case 'Staff': return 'bg-primary text-primary-foreground';
      case 'Senior': return 'bg-success/10 text-success border-success/20';
      case 'Mid-Level': return 'bg-warning/10 text-warning border-warning/20';
      case 'Junior': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <Card className={cn("shadow-sm", className)}>
      <CardHeader className="border-b bg-muted/25">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">Representative Overview</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8">
              <ArrowUpDown className="h-4 w-4 mr-2" />
              Sort
            </Button>
            <Button variant="outline" size="sm" className="h-8">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="relative overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-muted/50">
              <TableRow>
                <TableHead className="w-[200px] font-semibold">Representative</TableHead>
                <TableHead className="font-semibold">Market</TableHead>
                <TableHead className="font-semibold">Segment</TableHead>
                <TableHead className="font-semibold">Role & Seniority</TableHead>
                <TableHead className="text-right font-semibold">Target</TableHead>
                <TableHead className="text-right font-semibold">Capacity</TableHead>
                <TableHead className="text-center font-semibold">Safety %</TableHead>
                <TableHead className="text-right font-semibold">Contribution</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((rep) => (
                <TableRow key={rep.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">
                    <div>
                      <div className="font-semibold">{rep.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Started {new Date(rep.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-medium">
                      {rep.market}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-medium">
                      {rep.segment}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{rep.role}</div>
                      <Badge 
                        variant="outline" 
                        className={cn("text-xs", getSeniorityBadgeColor(rep.seniority))}
                      >
                        {rep.seniority}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {formatCurrency(rep.target)}
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold">
                    {formatCurrency(rep.capacity)}
                  </TableCell>
                  <TableCell className="text-center">
                    <SafetyBadge percentage={rep.safetyPercentage} />
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {rep.contribution.toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {/* Table summary footer */}
        <div className="border-t bg-muted/25 p-4">
          <div className="flex justify-between text-sm">
            <span className="font-medium">Total ({tableData.length} reps)</span>
            <div className="flex gap-8">
              <span>Target: <span className="font-mono font-semibold">{formatCurrency(470000)}</span></span>
              <span>Capacity: <span className="font-mono font-semibold">{formatCurrency(355800)}</span></span>
              <span>Safety: <SafetyBadge percentage={75.7} /></span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}