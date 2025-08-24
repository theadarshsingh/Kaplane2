import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Download, Settings as SettingsIcon, HelpCircle, Calculator } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const [currency, setCurrency] = useState("EUR");
  const [horizon, setHorizon] = useState("12");

  const templates = [
    { name: "Roster Template", file: "roster-template.csv", description: "Rep details, roles, markets, segments" },
    { name: "Targets Template", file: "targets-template.csv", description: "Monthly targets and fallback rules" },
    { name: "Seasonality Template", file: "seasonality-template.csv", description: "Monthly adjustment factors by market" },
    { name: "Ramp Template", file: "ramp-template.csv", description: "Ramp percentages by role and seniority" }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Configure templates, calculations, and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Templates */}
        <Card className="shadow-sm">
          <CardHeader className="border-b">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <Download className="h-5 w-5 text-primary" />
              CSV Templates
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {templates.map((template, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{template.name}</h4>
                    <p className="text-xs text-muted-foreground">{template.description}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card className="shadow-sm">
          <CardHeader className="border-b">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <SettingsIcon className="h-5 w-5 text-primary" />
              Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="currency">Default Currency</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="GBP">GBP (£)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="horizon">Forecast Horizon</Label>
              <Select value={horizon} onValueChange={setHorizon}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6">6 months</SelectItem>
                  <SelectItem value="9">9 months</SelectItem>
                  <SelectItem value="12">12 months</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="safety-threshold">Safety Threshold</Label>
              <Input 
                id="safety-threshold"
                type="number"
                placeholder="90"
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                Percentage below which capacity is flagged as risky
              </p>
            </div>

            <Button className="w-full">Save Preferences</Button>
          </CardContent>
        </Card>
      </div>

      {/* Calculation Logic */}
      <Card className="shadow-sm">
        <CardHeader className="border-b">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            How Capacity is Calculated
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4 text-sm">
            <div className="p-4 bg-muted/25 rounded-lg">
              <h4 className="font-medium mb-2">Basic Formula</h4>
              <code className="text-xs bg-muted px-2 py-1 rounded">
                Capacity = Base Target × Ramp Factor × Seasonality Factor × FTE
              </code>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  Components
                </h4>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <p><strong>Base Target:</strong> Monthly quota assigned to rep or derived from role/market/segment defaults</p>
                  <p><strong>Ramp Factor:</strong> Productivity percentage based on months since start date and role/seniority</p>
                  <p><strong>Seasonality Factor:</strong> Market-specific monthly adjustment (e.g., 0.8 for December in DACH)</p>
                  <p><strong>FTE:</strong> Full-time equivalent (1.0 for full-time, 0.5 for part-time)</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Safety Percentage</h4>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <p><strong>Formula:</strong> (Total Capacity / Total Target) × 100</p>
                  <p><strong>Green Zone:</strong> ≥95% (low risk)</p>
                  <p><strong>Yellow Zone:</strong> 80-94% (moderate risk)</p>
                  <p><strong>Red Zone:</strong> &lt;80% (high risk)</p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="text-xs text-muted-foreground">
              <p><strong>Note:</strong> Calculations update in real-time as roster, targets, and profile data changes. 
              Historical data is preserved for trend analysis and capacity planning.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}