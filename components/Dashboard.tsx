
import React from 'react';
import type { KpiData, HealthScoreData } from '../types';
import ScoreGauge from './ScoreGauge';
import ScoreBreakdown from './ScoreBreakdown';
import TrendAlert from './TrendAlert';
import KpiCard from './KpiCard';

interface Props {
  kpiData: KpiData | null;
  healthData: HealthScoreData | null;
  isLoading: boolean;
  error: string | null;
}

const Dashboard: React.FC<Props> = ({ kpiData, healthData, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <svg className="animate-spin h-12 w-12 text-teal-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg text-gray-300">AI is analyzing your product's health...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-full bg-red-900/20 border border-red-500 rounded-lg p-6">
          <p className="text-red-300 text-center">{error}</p>
        </div>
      );
    }

    if (!healthData || !kpiData) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <h2 className="text-2xl font-bold text-gray-300">Welcome to your Dashboard</h2>
          <p className="mt-2 text-gray-400">Enter your product's KPIs on the left to generate a health score.</p>
        </div>
      );
    }
    
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col items-center justify-center">
            <ScoreGauge score={healthData.overallScore} />
          </div>
          <div className="md:col-span-2 bg-gray-800/50 p-6 rounded-lg border border-gray-700 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-gray-200 mb-4">Health Trend</h3>
            <TrendAlert trend={healthData.trend} />
          </div>
        </div>

        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold text-gray-200 mb-2">AI Analysis</h3>
            <p className="text-gray-300">{healthData.analysis}</p>
        </div>
        
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold text-gray-200 mb-4">Score Breakdown</h3>
          <ScoreBreakdown breakdown={healthData.breakdown} />
        </div>
        
        <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold text-gray-200 mb-4">Original KPIs</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              <KpiCard title="Adoption" value={`${kpiData.adoption}%`} />
              <KpiCard title="Retention" value={`${kpiData.retention}%`} />
              <KpiCard title="Engagement" value={`${kpiData.engagement}%`} />
              <KpiCard title="Revenue" value={`$${kpiData.revenue.toLocaleString()}`} />
              <KpiCard title="Bugs" value={kpiData.bugCount.toString()} />
              <KpiCard title="NPS" value={kpiData.nps.toString()} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-2xl border border-gray-700 min-h-[600px] flex flex-col">
      {renderContent()}
    </div>
  );
};

export default Dashboard;
