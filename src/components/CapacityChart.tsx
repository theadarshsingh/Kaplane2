import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, LineChart as LineChartIcon } from "lucide-react";
import { useState } from "react";
import { formatCurrency } from "@/data/sampleData";

interface CapacityChartProps {
  className?: string;
}

const trendData = [
  { month: 'Feb 24', capacity: 298000, target: 420000, safety: 71 },
  { month: 'Mar 24', capacity: 325000, target: 435000, safety: 75 },
  { month: 'Apr 24', capacity: 342000, target: 450000, safety: 76 },
  { month: 'May 24', capacity: 338000, target: 465000, safety: 73 },
  { month: 'Jun 24', capacity: 351000, target: 470000, safety: 75 },
  { month: 'Jul 24', capacity: 348000, target: 470000, safety: 74 },
  { month: 'Aug 24', capacity: 356000, target: 470000, safety: 76 },
  { month: 'Sep 24', capacity: 365000, target: 485000, safety: 75 },
  { month: 'Oct 24', capacity: 378000, target: 500000, safety: 76 },
  { month: 'Nov 24', capacity: 385000, target: 515000, safety: 75 },
  { month: 'Dec 24', capacity: 320000, target: 450000, safety: 71 },
  { month: 'Jan 25', capacity: 390000, target: 520000, safety: 75 }
];

const breakdownData = [
  { name: 'UKI', capacity: 142000, target: 188000, safety: 76 },
  { name: 'DACH', capacity: 118000, target: 157000, safety: 75 },
  { name: 'FRANCE', capacity: 45000, target: 63000, safety: 71 },
  { name: 'NORDICS', capacity: 32000, target: 42000, safety: 76 },
  { name: 'BENELUX', capacity: 19000, target: 20000, safety: 95 }
];

export function CapacityChart({ className }: CapacityChartProps) {
  const [viewType, setViewType] = useState<'line' | 'area'>('area');
  const [breakdownBy, setBreakdownBy] = useState<'market' | 'segment'>('market');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border rounded-lg p-3 shadow-lg">
          <p className="font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.name.includes('Safety') ? `${entry.value}%` : formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Trend Chart */}
      <Card className="shadow-sm">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Capacity Trend (12 Months)</CardTitle>
            <div className="flex items-center gap-2">
              <ToggleGroup type="single" value={viewType} onValueChange={(value) => value && setViewType(value as 'line' | 'area')}>
                <ToggleGroupItem value="line" size="sm">
                  <LineChartIcon className="h-4 w-4" />
                </ToggleGroupItem>
                <ToggleGroupItem value="area" size="sm">
                  <BarChart3 className="h-4 w-4" />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              {viewType === 'area' ? (
                <AreaChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `€${(value/1000).toFixed(0)}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="target" 
                    stackId="1"
                    stroke="hsl(var(--muted-foreground))" 
                    fill="hsl(var(--muted))" 
                    fillOpacity={0.6}
                    name="Target"
                  />
                  <Area 
                    type="monotone" 
                    dataKey="capacity" 
                    stackId="2"
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.8}
                    name="Capacity"
                  />
                </AreaChart>
              ) : (
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `€${(value/1000).toFixed(0)}K`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="target" 
                    stroke="hsl(var(--muted-foreground))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--muted-foreground))', r: 4 }}
                    name="Target"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="capacity" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                    name="Capacity"
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Breakdown Chart */}
      <Card className="shadow-sm">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold">Capacity Breakdown</CardTitle>
            <ToggleGroup type="single" value={breakdownBy} onValueChange={(value) => value && setBreakdownBy(value as 'market' | 'segment')}>
              <ToggleGroupItem value="market" size="sm">By Market</ToggleGroupItem>
              <ToggleGroupItem value="segment" size="sm">By Segment</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={breakdownData} barGap={10}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `€${(value/1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="target" fill="hsl(var(--muted))" name="Target" radius={[2, 2, 0, 0]} />
                <Bar dataKey="capacity" fill="hsl(var(--primary))" name="Capacity" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}