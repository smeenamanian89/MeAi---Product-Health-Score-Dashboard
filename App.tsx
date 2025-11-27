
import React, { useState, useCallback } from 'react';
import KpiInputForm from './components/KpiInputForm';
import Dashboard from './components/Dashboard';
import { calculateHealthScore } from './services/geminiService';
import type { KpiData, HealthScoreData } from './types';
import { PRESET_KPIS } from './constants';

const App: React.FC = () => {
  const [kpiData, setKpiData] = useState<KpiData | null>(null);
  const [healthData, setHealthData] = useState<HealthScoreData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = useCallback(async (data: KpiData) => {
    setIsLoading(true);
    setError(null);
    setHealthData(null);
    setKpiData(data);
    try {
      const result = await calculateHealthScore(data);
      setHealthData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handlePreset = (preset: KpiData) => {
    setKpiData(preset);
    handleCalculate(preset);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
            Product Health Score Dashboard
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            Leveraging AI to generate a holistic view of your product's performance.
          </p>
        </header>
        
        <main className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/3 xl:w-1/4">
            <KpiInputForm onSubmit={handleCalculate} isLoading={isLoading} />
             <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                <h3 className="font-semibold text-lg mb-3 text-gray-200">Try a Preset</h3>
                <div className="flex flex-wrap gap-2">
                    <button onClick={() => handlePreset(PRESET_KPIS.healthy)} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 text-sm">Healthy</button>
                    <button onClick={() => handlePreset(PRESET_KPIS.average)} className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 text-sm">Average</button>
                    <button onClick={() => handlePreset(PRESET_KPIS.unhealthy)} className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 text-sm">Unhealthy</button>
                </div>
            </div>
          </div>
          <div className="lg:w-2/3 xl:w-3/4">
            <Dashboard 
              kpiData={kpiData}
              healthData={healthData}
              isLoading={isLoading}
              error={error} 
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
