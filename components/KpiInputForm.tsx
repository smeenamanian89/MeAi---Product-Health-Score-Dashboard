
import React, { useState } from 'react';
import type { KpiData } from '../types';

interface Props {
  onSubmit: (data: KpiData) => void;
  isLoading: boolean;
}

const KpiInputForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<KpiData>({
    adoption: 70,
    retention: 65,
    engagement: 55,
    revenue: 50000,
    bugCount: 25,
    nps: 40,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: Number(value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputFields = [
    { name: 'adoption', label: 'Adoption Rate (%)', min: 0, max: 100, step: 1 },
    { name: 'retention', label: 'Retention Rate (%)', min: 0, max: 100, step: 1 },
    { name: 'engagement', label: 'Engagement Rate (%)', min: 0, max: 100, step: 1 },
    { name: 'revenue', label: 'Monthly Revenue ($)', min: 0, step: 1000 },
    { name: 'bugCount', label: 'Critical Bugs', min: 0, step: 1 },
    { name: 'nps', label: 'NPS', min: -100, max: 100, step: 1 },
  ];

  return (
    <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-teal-300">Enter KPIs</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {inputFields.map(field => (
          <div key={field.name}>
            <label htmlFor={field.name} className="block text-sm font-medium text-gray-300 mb-1">
              {field.label}
            </label>
            <input
              type="number"
              id={field.name}
              name={field.name}
              value={formData[field.name as keyof KpiData]}
              onChange={handleChange}
              min={field.min}
              max={field.max}
              step={field.step}
              className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-gray-100 focus:ring-2 focus:ring-teal-400 focus:border-teal-400 transition"
              required
            />
          </div>
        ))}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-4 rounded-md transition-all duration-200 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            'Calculate Health Score'
          )}
        </button>
      </form>
    </div>
  );
};

export default KpiInputForm;
