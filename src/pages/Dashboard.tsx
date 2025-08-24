import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { LayoutGrid, Columns3, Eye } from "lucide-react";
import { KPICard } from "@/components/KPICard";
import { FilterBar } from "@/components/FilterBar";
import { CapacityChart } from "@/components/CapacityChart";
import { RepTable } from "@/components/RepTable";
import { InsightsPanel } from "@/components/InsightsPanel";
import { sampleKPIs } from "@/data/sampleData";

export default function Dashboard() {
  const [layoutVariant, setLayoutVariant] = useState<'A' | 'B'>('A');

  const LayoutVariantA = () => (
    <div className="space-y-6">
      {/* KPI Bar - Full Width Top */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sampleKPIs.map((kpi, index) => (
          <KPICard key={index} kpi={kpi} />
        ))}
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts */}
        <div className="lg:col-span-2">
          <CapacityChart />
        </div>
        
        {/* Right Column - Insights */}
        <div className="lg:col-span-1">
          <InsightsPanel />
        </div>
      </div>

      {/* Bottom - Rep Table */}
      <RepTable />
    </div>
  );

  const LayoutVariantB = () => (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-full">
      {/* Left Rail - KPIs and Insights */}
      <div className="xl:col-span-1 space-y-6">
        <div className="space-y-4">
          {sampleKPIs.map((kpi, index) => (
            <KPICard key={index} kpi={kpi} />
          ))}
        </div>
        <InsightsPanel className="hidden xl:block" />
      </div>

      {/* Main Content Area */}
      <div className="xl:col-span-3 space-y-6">
        {/* Filters */}
        <FilterBar />

        {/* Chart at Top */}
        <CapacityChart />

        {/* Rep Table in Card */}
        <RepTable />
        
        {/* Mobile Insights */}
        <div className="block xl:hidden">
          <InsightsPanel />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header with Layout Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Revenue capacity overview and insights
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-xs">
            Current: August 2024
          </Badge>
          
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Layout:</span>
            <ToggleGroup 
              type="single" 
              value={layoutVariant} 
              onValueChange={(value) => value && setLayoutVariant(value as 'A' | 'B')}
              className="border rounded-md"
            >
              <ToggleGroupItem value="A" size="sm" className="px-3">
                <LayoutGrid className="h-4 w-4 mr-1" />
                A
              </ToggleGroupItem>
              <ToggleGroupItem value="B" size="sm" className="px-3">
                <Columns3 className="h-4 w-4 mr-1" />
                B
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>

      {/* Render Selected Layout */}
      {layoutVariant === 'A' ? <LayoutVariantA /> : <LayoutVariantB />}
    </div>
  );
}