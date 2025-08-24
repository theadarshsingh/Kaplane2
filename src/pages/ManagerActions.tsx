import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { UserCheck, UserX, TrendingUp, CalendarIcon, ExternalLink } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { sampleReps, formatCurrency } from "@/data/sampleData";

export default function ManagerActions() {
  const [selectedRep, setSelectedRep] = useState("");
  const [actionType, setActionType] = useState<"promotion" | "exit" | "">("");
  const [effectiveDate, setEffectiveDate] = useState<Date>();
  const [newRole, setNewRole] = useState("");
  const [newSeniority, setNewSeniority] = useState("");

  const roles = [
    "Sales Development Rep",
    "Account Executive", 
    "Senior Account Executive",
    "Enterprise Account Executive",
    "Sales Manager"
  ];

  const seniorityLevels = ["Junior", "Mid-Level", "Senior", "Staff"];

  const selectedRepData = sampleReps.find(rep => rep.id === selectedRep);

  const calculateImpact = () => {
    if (!selectedRepData || !effectiveDate) return null;
    
    // Mock impact calculation
    const currentCapacity = 68000; // From sample data
    const projectedCapacity = actionType === "promotion" ? currentCapacity * 1.2 : 0;
    const teamImpact = actionType === "promotion" ? "+12%" : "-8%";
    
    return { currentCapacity, projectedCapacity, teamImpact };
  };

  const impact = calculateImpact();

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Manager Actions</h1>
        <p className="text-muted-foreground">
          Process promotions and exits with capacity impact preview
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Action Form */}
        <div className="lg:col-span-2">
          <Card className="shadow-sm">
            <CardHeader className="border-b">
              <CardTitle className="text-lg font-semibold">New Action</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {/* Rep Selection */}
              <div className="space-y-2">
                <Label htmlFor="rep-select">Representative</Label>
                <Select value={selectedRep} onValueChange={setSelectedRep}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a representative" />
                  </SelectTrigger>
                  <SelectContent>
                    {sampleReps.map(rep => (
                      <SelectItem key={rep.id} value={rep.id}>
                        <div className="flex items-center gap-2">
                          <span>{rep.name}</span>
                          <Badge variant="outline" className="text-xs">
                            {rep.market} {rep.segment}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Action Type */}
              <div className="space-y-2">
                <Label>Action Type</Label>
                <div className="flex gap-4">
                  <Button
                    variant={actionType === "promotion" ? "default" : "outline"}
                    onClick={() => setActionType("promotion")}
                    className="flex-1"
                  >
                    <UserCheck className="h-4 w-4 mr-2" />
                    Promotion
                  </Button>
                  <Button
                    variant={actionType === "exit" ? "default" : "outline"}
                    onClick={() => setActionType("exit")}
                    className="flex-1"
                  >
                    <UserX className="h-4 w-4 mr-2" />
                    Exit
                  </Button>
                </div>
              </div>

              {/* Promotion Fields */}
              {actionType === "promotion" && (
                <div className="space-y-4 p-4 border rounded-lg bg-muted/25">
                  <h4 className="font-medium">Promotion Details</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="new-role">New Role</Label>
                      <Select value={newRole} onValueChange={setNewRole}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select new role" />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map(role => (
                            <SelectItem key={role} value={role}>{role}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="new-seniority">New Seniority</Label>
                      <Select value={newSeniority} onValueChange={setNewSeniority}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select seniority" />
                        </SelectTrigger>
                        <SelectContent>
                          {seniorityLevels.map(level => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {/* Effective Date */}
              <div className="space-y-2">
                <Label>Effective Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !effectiveDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {effectiveDate ? format(effectiveDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={effectiveDate}
                      onSelect={setEffectiveDate}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Confirmation */}
              {selectedRepData && actionType && effectiveDate && (
                <div className="p-4 border rounded-lg bg-primary/5 border-primary/20">
                  <p className="text-sm font-medium mb-2">Confirmation</p>
                  <p className="text-sm text-muted-foreground">
                    {actionType === "promotion" 
                      ? `We'll close the current assignment for ${selectedRepData.name} and create a new active row as ${newRole} (${newSeniority}) from ${format(effectiveDate, "PPP")}.`
                      : `We'll mark ${selectedRepData.name} as inactive from ${format(effectiveDate, "PPP")}.`
                    }
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button 
                  className="flex-1"
                  disabled={!selectedRep || !actionType || !effectiveDate}
                >
                  {actionType === "promotion" ? "Process Promotion" : "Process Exit"}
                </Button>
                <Button variant="outline" onClick={() => {
                  setSelectedRep("");
                  setActionType("");
                  setEffectiveDate(undefined);
                  setNewRole("");
                  setNewSeniority("");
                }}>
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Impact Preview */}
        <div className="lg:col-span-1">
          <Card className="shadow-sm">
            <CardHeader className="border-b">
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Impact Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {selectedRepData && impact ? (
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">{selectedRepData.name}</h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>{selectedRepData.role} • {selectedRepData.seniority}</p>
                      <p>{selectedRepData.market} {selectedRepData.segment}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm">Current Capacity</span>
                      <span className="text-sm font-mono">
                        {formatCurrency(impact.currentCapacity)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Projected Capacity</span>
                      <span className={cn(
                        "text-sm font-mono",
                        actionType === "promotion" ? "text-success" : "text-destructive"
                      )}>
                        {formatCurrency(impact.projectedCapacity)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Team Impact</span>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          actionType === "promotion" 
                            ? "bg-success/10 text-success border-success/20"
                            : "bg-destructive/10 text-destructive border-destructive/20"
                        )}
                      >
                        {impact.teamImpact}
                      </Badge>
                    </div>
                  </div>

                  <Separator />

                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <a href="/?rep=rep-001" className="flex items-center gap-2">
                      See Dashboard Impact
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </Button>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <TrendingUp className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Select a rep and action to see impact preview</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}