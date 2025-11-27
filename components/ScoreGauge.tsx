
import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface Props {
  score: number;
}

const ScoreGauge: React.FC<Props> = ({ score }) => {
  const getScoreColor = () => {
    if (score >= 75) return '#10B981'; // Green-500
    if (score >= 50) return '#F59E0B'; // Amber-500
    return '#EF4444'; // Red-500
  };

  const data = [{ name: 'score', value: score }];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
        <h3 className="text-lg font-semibold text-gray-300 mb-2">Overall Health Score</h3>
        <div className="relative w-48 h-48">
             <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                    innerRadius="70%"
                    outerRadius="100%"
                    data={data}
                    startAngle={90}
                    endAngle={-270}
                    barSize={20}
                >
                    <PolarAngleAxis
                    type="number"
                    domain={[0, 100]}
                    angleAxisId={0}
                    tick={false}
                    />
                    <RadialBar
                    background={{ fill: '#374151' }} // gray-700
                    dataKey="value"
                    cornerRadius={10}
                    fill={getScoreColor()}
                    />
                </RadialBarChart>
            </ResponsiveContainer>
             <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                <span className="text-5xl font-bold" style={{ color: getScoreColor() }}>
                {score}
                </span>
            </div>
        </div>
    </div>
  );
};

export default ScoreGauge;
