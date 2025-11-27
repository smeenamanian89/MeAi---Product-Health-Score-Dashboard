
import React from 'react';
import type { Trend } from '../types';

interface Props {
  trend: Trend;
}

const TrendAlert: React.FC<Props> = ({ trend }) => {
  const trendConfig = {
    improving: {
      bgColor: 'bg-green-500/20',
      textColor: 'text-green-300',
      borderColor: 'border-green-500',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12 7a1 1 0 11-2 0 1 1 0 012 0zm-4 7a1 1 0 100 2h8a1 1 0 100-2H8z" clipRule="evenodd" />
          <path fillRule="evenodd" d="M10 3a1 1 0 011 1v1.586l1.707 1.707a1 1 0 01-1.414 1.414L10 6.414V17a1 1 0 11-2 0V6.414L6.293 8.707a1 1 0 01-1.414-1.414L8.586 4.586V4a1 1 0 011-1z" clipRule="evenodd" />
        </svg>
      ),
      text: 'Health Improving',
    },
    declining: {
      bgColor: 'bg-red-500/20',
      textColor: 'text-red-300',
      borderColor: 'border-red-500',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 17a1 1 0 01-1-1v-1.586l-1.707-1.707a1 1 0 011.414-1.414L10 13.586V3a1 1 0 112 0v10.586l1.707-1.707a1 1 0 011.414 1.414L11.414 15.414V16a1 1 0 01-1 1z" clipRule="evenodd" />
        </svg>
      ),
      text: 'Health Declining',
    },
    stable: {
      bgColor: 'bg-yellow-500/20',
      textColor: 'text-yellow-300',
      borderColor: 'border-yellow-500',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3.707 10.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L10 11.586V3a1 1 0 10-2 0v8.586L6.293 10.293a1 1 0 00-1.414 0zM17.707 8.293a1 1 0 00-1.414 1.414L18 11.414V19a1 1 0 102 0v-7.586l1.707-1.707a1 1 0 00-1.414-1.414L19 8.414z" clipRule="evenodd" />
        </svg>
      ),
      text: 'Health Stable',
    },
  };

  const config = trendConfig[trend];

  return (
    <div className={`flex items-center p-3 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
      {config.icon}
      <span className={`font-semibold ${config.textColor}`}>{config.text}</span>
    </div>
  );
};

export default TrendAlert;
