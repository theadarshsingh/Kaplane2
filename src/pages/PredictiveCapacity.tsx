import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, TrendingUp, Users, Calendar, Lightbulb } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState } from "react";
import { formatCurrency } from "@/data/sampleData";

export default function PredictiveCapacity() {
  const [attritionRate, setAttritionRate] = useState([5]);
  const [confidenceLevel, setConfidenceLevel] = useState<'low' | 'base' | 'high'>('base');
  const [hiringCount, setHiringCount] = useState([2]);
  
  const forecastData = [
    { 
      month: 'Sep 24', 
      base: 365000, 
      low: 340000, 
      high: 385000,
      target: 485000,
      safety: 75
    },
    { 
      month: 'Oct 24', 
      base: 358000, 
      low: 320000, 
      high: 390000,
      target: 500000,
      safety: 72
    },
    { 
      month: 'Nov 24', 
      base: 372000, 
      low: 335000, 
      high: 405000,
      target: 515000,
      safety: 72
    }
  ];

  const riskHeatmap = [
    { market: 'UKI', sep: 78, oct: 74, nov: 76 },
    { market: 'DACH', sep: 82, oct: 78, nov: 80 },
    { market: 'FRANCE', sep: 71, oct: 68, nov: 70 },
    { market: 'NORDICS', sep: 88, oct: 85, nov: 87 },
    { market: 'BENELUX', sep: 95, oct: 92, nov: 94 }
  ];

  const topRisks = [
    { 
      item: "UKI MID trending <90% safety",
      impact: "High",
      probability: "85%"
    },
    {
      item: "FRANCE segment capacity gap widening", 
      impact: "Medium",
      probability: "70%"
    },
    {
      item: "New hire ramp slower than expected",
      impact: "Medium", 
      probability: "60%"
    }
  ];

  const mitigationSuggestions = [
    "Backfill 2 SMB AEs in UKI by October to reach 95% safety",
    "Accelerate FRANCE hiring pipeline by 3 weeks",
    "Consider quota adjustments for ramping reps in Q4",
    "Cross-train BENELUX reps for UKI overflow capacity"
  ];

  const getSafetyColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-success text-success-foreground';
    if (percentage >= 75) return 'bg-warning text-warning-foreground';
    return 'bg-destructive text-destructive-foreground';
  };

  const getRiskColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'Medium': return 'bg-warning/10 text-warning border-warning/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Predictive Capacity</h1>
        <p className="text-muted-foreground">
          Forecast near-term risks and plan mitigations
        </p>
      </div>

      <Tabs defaultValue="forecast" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="forecast">Forecast</TabsTrigger>
          <TabsTrigger value="risks">Risk Analysis</TabsTrigger>
          <TabsTrigger value="scenarios">What-If Studio</TabsTrigger>
        </TabsList>

        <TabsContent value="forecast" className="space-y-6">
          {/* Safety Forecast */}
          <Card className="shadow-sm">
            <CardHeader className="border-b">
              <CardTitle className="text-lg font-semibold">Safety Forecast (Next 3 Months)</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `€${(value/1000).toFixed(0)}K`} />
                    <Tooltip 
                      formatter={(value: number, name: string) => [
                        name.includes('target') ? formatCurrency(value) : formatCurrency(value), 
                        name
                      ]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="high" 
                      stackId="1"
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.2}
                      name="High Scenario"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="base" 
                      stackId="2"
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.6}
                      name="Base Scenario"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="low" 
                      stackId="3"
                      stroke="hsl(var(--primary))" 
                      fill="hsl(var(--primary))" 
                      fillOpacity={0.8}
                      name="Low Scenario"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Risk Heatmap */}
          <Card className="shadow-sm">
            <CardHeader className="border-b">
              <CardTitle className="text-lg font-semibold">Safety Heatmap by Market</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 px-4 font-medium">Market</th>
                      <th className="text-center py-2 px-4 font-medium">Sep 24</th>
                      <th className="text-center py-2 px-4 font-medium">Oct 24</th>
                      <th className="text-center py-2 px-4 font-medium">Nov 24</th>
                    </tr>
                  </thead>
                  <tbody>
                    {riskHeatmap.map((row) => (
                      <tr key={row.market} className="border-b">
                        <td className="py-3 px-4 font-medium">{row.market}</td>
                        <td className="py-3 px-4 text-center">
                          <Badge className={getSafetyColor(row.sep)}>
                            {row.sep}%
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Badge className={getSafetyColor(row.oct)}>
                            {row.oct}%
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <Badge className={getSafetyColor(row.nov)}>
                            {row.nov}%
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Risks */}
            <Card className="shadow-sm">
              <CardHeader className="border-b">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-warning" />
                  Top Risks
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {topRisks.map((risk, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-1">
                        <p className="font-medium text-sm mb-1">{risk.item}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={getRiskColor(risk.impact)}>
                            {risk.impact} Impact
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {risk.probability} likely
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Mitigation Suggestions */}
            <Card className="shadow-sm">
              <CardHeader className="border-b">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  Mitigation Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {mitigationSuggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <p className="text-sm">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="scenarios" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Risk Inputs */}
            <div className="lg:col-span-1">
              <Card className="shadow-sm">
                <CardHeader className="border-b">
                  <CardTitle className="text-lg font-semibold">Risk Inputs</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="space-y-2">
                    <Label>Likely Exits</Label>
                    <div className="space-y-2">
                      {['Emma Thompson', 'Max Weber'].map(name => (
                        <div key={name} className="flex items-center space-x-2">
                          <Checkbox id={name} />
                          <label htmlFor={name} className="text-sm">{name}</label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Hiring Pipeline</Label>
                    <div className="space-y-2">
                      <Label className="text-xs text-muted-foreground">New hires next 3 months</Label>
                      <Slider
                        value={hiringCount}
                        onValueChange={setHiringCount}
                        max={10}
                        min={0}
                        step={1}
                        className="w-full"
                      />
                      <div className="text-sm text-muted-foreground">
                        {hiringCount[0]} new hires
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Attrition Risk</Label>
                    <Slider
                      value={attritionRate}
                      onValueChange={setAttritionRate}
                      max={20}
                      min={0}
                      step={1}
                      className="w-full"
                    />
                    <div className="text-sm text-muted-foreground">
                      {attritionRate[0]}% annual attrition
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Confidence Level</Label>
                    <div className="flex gap-2">
                      {(['low', 'base', 'high'] as const).map(level => (
                        <Button
                          key={level}
                          variant={confidenceLevel === level ? "default" : "outline"}
                          size="sm"
                          onClick={() => setConfidenceLevel(level)}
                          className="flex-1 capitalize"
                        >
                          {level}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Scenario Results */}
            <div className="lg:col-span-2">
              <Card className="shadow-sm">
                <CardHeader className="border-b">
                  <CardTitle className="text-lg font-semibold">Scenario Results</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-center py-12 text-muted-foreground">
                    <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Adjust inputs to see updated forecasts</p>
                    <p className="text-sm mt-2">
                      Current scenario: {confidenceLevel} confidence, {hiringCount[0]} hires, {attritionRate[0]}% attrition
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}