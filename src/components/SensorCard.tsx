import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface SensorCardProps {
  title: string;
  value: string;
  icon: typeof LucideIcon;
  color: 'blue' | 'green' | 'yellow' | 'red';
  percentage?: number;
}

const SensorCard: React.FC<SensorCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  percentage 
}) => {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50 border-blue-200',
      icon: 'text-blue-600',
      progress: 'bg-blue-500',
      progressBg: 'bg-blue-100',
    },
    green: {
      bg: 'bg-green-50 border-green-200',
      icon: 'text-green-600',
      progress: 'bg-green-500',
      progressBg: 'bg-green-100',
    },
    yellow: {
      bg: 'bg-yellow-50 border-yellow-200',
      icon: 'text-yellow-600',
      progress: 'bg-yellow-500',
      progressBg: 'bg-yellow-100',
    },
    red: {
      bg: 'bg-red-50 border-red-200',
      icon: 'text-red-600',
      progress: 'bg-red-500',
      progressBg: 'bg-red-100',
    },
  };

  const classes = colorClasses[color];

  return (
    <div className={`${classes.bg} border rounded-xl p-4 sm:p-6 transition-all duration-200 hover:shadow-md`}>
      <div className="flex items-center space-x-3 mb-3 sm:mb-4">
        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${classes.icon}`} />
        <h3 className="text-gray-700 font-medium text-sm sm:text-base">{title}</h3>
      </div>
      
      <div className="mb-3 sm:mb-4">
        <p className="text-xl sm:text-2xl font-bold text-gray-800">{value}</p>
      </div>

      {percentage !== undefined && (
        <div className="space-y-2">
          <div className={`w-full ${classes.progressBg} rounded-full h-2`}>
            <div 
              className={`${classes.progress} h-2 rounded-full transition-all duration-500 ease-out`}
              style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SensorCard;