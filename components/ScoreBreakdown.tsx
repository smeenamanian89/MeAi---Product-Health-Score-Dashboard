import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';
import type { KpiBreakdown } from '../types';

interface Props {
  breakdown: KpiBreakdown[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const individualScorePayload = payload.find(p => p.dataKey === 'Individual Score');
      const contributionPayload = payload.find(p => p.dataKey === 'Weighted Contribution');

      return (
        <div className="p-2 bg-gray-700 border border-gray-600 rounded-md shadow-lg">
          <p className="label font-bold text-teal-300">{`${label}`}</p>
          {individualScorePayload && <p className="intro text-gray-200" style={{ color: individualScorePayload.color }}>{`Individual Score: ${individualScorePayload.value}`}</p>}
          {contributionPayload && <p className="intro text-gray-200" style={{ color: contributionPayload.color }}>{`Weighted Contribution: ${contributionPayload.value}`}</p>}
          {contributionPayload && <p className="intro text-gray-300">{`Weight: ${(contributionPayload.payload.weight * 100).toFixed(0)}%`}</p>}
        </div>
      );
    }
  
    return null;
  };

const ScoreBreakdown: React.FC<Props> = ({ breakdown }) => {
  const formattedData = breakdown.map(item => ({
    name: item.name,
    'Individual Score': item.individualScore,
    'Weighted Contribution': item.score,
    weight: item.weight
  }));

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={formattedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
          <XAxis dataKey="name" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(14, 165, 233, 0.1)'}}/>
          <Legend />
          <Bar dataKey="Individual Score" fill="#38bdf8" />
          <Bar dataKey="Weighted Contribution" fill="#2DD4BF" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreBreakdown;