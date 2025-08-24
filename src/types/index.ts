// Core data types for Sales Capacity Planner

export interface Rep {
  id: string;
  name: string;
  role: string;
  seniority: 'Junior' | 'Mid-Level' | 'Senior' | 'Staff';
  market: 'UKI' | 'DACH' | 'BENELUX' | 'NORDICS' | 'FRANCE';
  segment: 'SMB' | 'MID' | 'ENT';
  startDate: string;
  endDate?: string;
  fte: number;
  isActive: boolean;
}

export interface Target {
  id: string;
  repId?: string;
  roleId?: string;
  market?: string;
  segment?: string;
  seniority?: string;
  monthlyTarget: number;
  effectiveDate: string;
}

export interface RampProfile {
  id: string;
  role: string;
  seniority: string;
  rampPercentages: { [month: number]: number }; // month since start -> percentage
}

export interface SeasonalityFactor {
  id: string;
  market: string;
  month: number; // 1-12
  factor: number; // multiplier, e.g., 0.8 for December
}

export interface CapacityCalculation {
  repId: string;
  month: string;
  baseTarget: number;
  rampFactor: number;
  seasonalityFactor: number;
  capacity: number;
  safetyPercentage: number;
}

export interface KPI {
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  tooltip?: string;
}

export interface ScenarioInput {
  id: string;
  name: string;
  exits: string[];
  promotions: { repId: string; newRole: string; newSeniority: string; effectiveDate: string }[];
  hires: { role: string; seniority: string; market: string; segment: string; startDate: string; fte: number }[];
  attritionRate?: number;
}