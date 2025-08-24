import { Rep, Target, RampProfile, SeasonalityFactor, CapacityCalculation, KPI } from '../types';

// Sample representatives
export const sampleReps: Rep[] = [
  {
    id: 'rep-001',
    name: 'Emma Thompson',
    role: 'Account Executive',
    seniority: 'Senior',
    market: 'UKI',
    segment: 'MID',
    startDate: '2023-01-15',
    fte: 1.0,
    isActive: true
  },
  {
    id: 'rep-002',
    name: 'Max Weber',
    role: 'Account Executive',
    seniority: 'Mid-Level',
    market: 'DACH',
    segment: 'ENT',
    startDate: '2023-06-01',
    fte: 1.0,
    isActive: true
  },
  {
    id: 'rep-003',
    name: 'Sophie Dubois',
    role: 'Sales Development Rep',
    seniority: 'Junior',
    market: 'FRANCE',
    segment: 'SMB',
    startDate: '2024-03-01',
    fte: 1.0,
    isActive: true
  },
  {
    id: 'rep-004',
    name: 'Lars Andersson',
    role: 'Account Executive',
    seniority: 'Staff',
    market: 'NORDICS',
    segment: 'ENT',
    startDate: '2022-08-15',
    fte: 1.0,
    isActive: true
  },
  {
    id: 'rep-005',
    name: 'Anna Janssen',
    role: 'Sales Development Rep',
    seniority: 'Mid-Level',
    market: 'BENELUX',
    segment: 'SMB',
    startDate: '2023-11-01',
    fte: 1.0,
    isActive: true
  },
  {
    id: 'rep-006',
    name: 'James Wilson',
    role: 'Account Executive',
    seniority: 'Junior',
    market: 'UKI',
    segment: 'MID',
    startDate: '2024-01-01',
    fte: 1.0,
    isActive: true
  }
];

// Sample targets
export const sampleTargets: Target[] = [
  { id: 'target-001', repId: 'rep-001', monthlyTarget: 85000, effectiveDate: '2024-01-01' },
  { id: 'target-002', repId: 'rep-002', monthlyTarget: 120000, effectiveDate: '2024-01-01' },
  { id: 'target-003', repId: 'rep-003', monthlyTarget: 25000, effectiveDate: '2024-01-01' },
  { id: 'target-004', repId: 'rep-004', monthlyTarget: 150000, effectiveDate: '2024-01-01' },
  { id: 'target-005', repId: 'rep-005', monthlyTarget: 30000, effectiveDate: '2024-01-01' },
  { id: 'target-006', repId: 'rep-006', monthlyTarget: 60000, effectiveDate: '2024-01-01' }
];

// Sample ramp profiles
export const sampleRampProfiles: RampProfile[] = [
  {
    id: 'ramp-ae-junior',
    role: 'Account Executive',
    seniority: 'Junior',
    rampPercentages: { 1: 0.2, 2: 0.4, 3: 0.6, 4: 0.8, 5: 0.9, 6: 1.0 }
  },
  {
    id: 'ramp-ae-mid',
    role: 'Account Executive',
    seniority: 'Mid-Level',
    rampPercentages: { 1: 0.3, 2: 0.6, 3: 0.8, 4: 1.0 }
  },
  {
    id: 'ramp-ae-senior',
    role: 'Account Executive',
    seniority: 'Senior',
    rampPercentages: { 1: 0.5, 2: 0.8, 3: 1.0 }
  },
  {
    id: 'ramp-sdr-all',
    role: 'Sales Development Rep',
    seniority: 'Junior',
    rampPercentages: { 1: 0.4, 2: 0.7, 3: 1.0 }
  }
];

// Sample seasonality factors
export const sampleSeasonalityFactors: SeasonalityFactor[] = [
  // UKI seasonality
  { id: 'sea-uki-dec', market: 'UKI', month: 12, factor: 0.7 },
  { id: 'sea-uki-jan', market: 'UKI', month: 1, factor: 0.9 },
  { id: 'sea-uki-aug', market: 'UKI', month: 8, factor: 0.8 },
  // DACH seasonality
  { id: 'sea-dach-dec', market: 'DACH', month: 12, factor: 0.6 },
  { id: 'sea-dach-jan', market: 'DACH', month: 1, factor: 0.85 },
  { id: 'sea-dach-aug', market: 'DACH', month: 8, factor: 0.75 },
  // Default factors for other months (1.0)
];

// Sample capacity calculations for current month
export const sampleCapacityData: CapacityCalculation[] = [
  {
    repId: 'rep-001',
    month: '2024-08',
    baseTarget: 85000,
    rampFactor: 1.0,
    seasonalityFactor: 0.8,
    capacity: 68000,
    safetyPercentage: 105
  },
  {
    repId: 'rep-002',
    month: '2024-08',
    baseTarget: 120000,
    rampFactor: 1.0,
    seasonalityFactor: 0.75,
    capacity: 90000,
    safetyPercentage: 98
  },
  {
    repId: 'rep-003',
    month: '2024-08',
    baseTarget: 25000,
    rampFactor: 0.7,
    seasonalityFactor: 1.0,
    capacity: 17500,
    safetyPercentage: 85
  },
  {
    repId: 'rep-004',
    month: '2024-08',
    baseTarget: 150000,
    rampFactor: 1.0,
    seasonalityFactor: 0.85,
    capacity: 127500,
    safetyPercentage: 112
  },
  {
    repId: 'rep-005',
    month: '2024-08',
    baseTarget: 30000,
    rampFactor: 0.8,
    seasonalityFactor: 1.0,
    capacity: 24000,
    safetyPercentage: 95
  },
  {
    repId: 'rep-006',
    month: '2024-08',
    baseTarget: 60000,
    rampFactor: 0.6,
    seasonalityFactor: 0.8,
    capacity: 28800,
    safetyPercentage: 72
  }
];

// Sample KPIs for dashboard
export const sampleKPIs: KPI[] = [
  {
    label: 'Total Capacity',
    value: '€355.8K',
    change: '+12.3%',
    changeType: 'positive',
    tooltip: 'Sum of all reps\' capacity for current month, adjusted for ramp and seasonality'
  },
  {
    label: 'Total Target',
    value: '€470K',
    change: '+5.2%',
    changeType: 'positive',
    tooltip: 'Sum of all active rep targets for current month'
  },
  {
    label: 'Safety %',
    value: '75.7%',
    change: '-3.8%',
    changeType: 'negative',
    tooltip: 'Capacity divided by Target - shows if we\'re on track to meet goals'
  },
  {
    label: 'Active Reps',
    value: '6',
    change: '+1',
    changeType: 'positive',
    tooltip: 'Number of currently active sales representatives'
  }
];

// Helper functions for data processing
export const getSafetyColor = (percentage: number): string => {
  if (percentage >= 95) return 'capacity-safe';
  if (percentage >= 80) return 'capacity-warning';
  return 'capacity-critical';
};

export const getSafetyBgColor = (percentage: number): string => {
  if (percentage >= 95) return 'capacity-safe-bg';
  if (percentage >= 80) return 'capacity-warning-bg';
  return 'capacity-critical-bg';
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatPercentage = (value: number): string => {
  return `${Math.round(value)}%`;
};