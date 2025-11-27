
import React from 'react';

interface Props {
  title: string;
  value: string;
}

const KpiCard: React.FC<Props> = ({ title, value }) => {
  return (
    <div className="bg-gray-700/50 p-4 rounded-lg text-center border border-gray-600">
      <h4 className="text-sm font-medium text-gray-400">{title}</h4>
      <p className="text-2xl font-bold text-teal-300 mt-1">{value}</p>
    </div>
  );
};

export default KpiCard;
