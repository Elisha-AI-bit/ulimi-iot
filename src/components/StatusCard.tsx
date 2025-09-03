import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatusCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color: 'blue' | 'green' | 'yellow' | 'red';
  status?: string;
}

const StatusCard: React.FC<StatusCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  color,
  status 
}) => {
  const colorClasses = {
    blue: {
      bg: 'bg-blue-50 border-blue-200',
      icon: 'text-blue-600',
      status: 'text-blue-700',
    },
    green: {
      bg: 'bg-green-50 border-green-200',
      icon: 'text-green-600',
      status: 'text-green-700',
    },
    yellow: {
      bg: 'bg-yellow-50 border-yellow-200',
      icon: 'text-yellow-600',
      status: 'text-yellow-700',
    },
    red: {
      bg: 'bg-red-50 border-red-200',
      icon: 'text-red-600',
      status: 'text-red-700',
    },
  };

  const classes = colorClasses[color];

  return (
    <div className={`${classes.bg} border rounded-xl p-6 transition-all duration-200 hover:shadow-md`}>
      <div className="flex items-center space-x-3 mb-4">
        <Icon className={`w-6 h-6 ${classes.icon}`} />
        <h3 className="text-gray-700 font-medium">{title}</h3>
      </div>
      
      <div className="mb-2">
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>

      {status && (
        <p className={`text-sm font-medium ${classes.status} capitalize`}>
          {status}
        </p>
      )}
    </div>
  );
};

export default StatusCard;