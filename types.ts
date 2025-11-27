export interface KpiData {
  adoption: number;
  retention: number;
  engagement: number;
  revenue: number;
  bugCount: number;
  nps: number;
}

export interface KpiBreakdown {
  name: string;
  score: number;
  individualScore: number;
  weight: number;
  value: number; 
}

export type Trend = "improving" | "declining" | "stable";

export interface HealthScoreData {
  overallScore: number;
  trend: Trend;
  analysis: string;
  breakdown: KpiBreakdown[];
}