
import type { KpiData } from './types';

export const PRESET_KPIS: { [key: string]: KpiData } = {
  healthy: {
    adoption: 85,
    retention: 75,
    engagement: 80,
    revenue: 120000,
    bugCount: 5,
    nps: 60,
  },
  average: {
    adoption: 60,
    retention: 50,
    engagement: 55,
    revenue: 50000,
    bugCount: 25,
    nps: 20,
  },
  unhealthy: {
    adoption: 30,
    retention: 25,
    engagement: 35,
    revenue: 10000,
    bugCount: 80,
    nps: -15,
  },
};
