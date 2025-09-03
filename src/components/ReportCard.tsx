import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface ReportCardProps {
  report: {
    title: string;
    value: string;
    icon: LucideIcon;
    color: 'orange' | 'blue' | 'green' | 'purple' | 'red' | 'teal';
  };
}

const ReportCard: React.FC<ReportCardProps> = ({ report }) => {
  const colorClasses = {
    orange: 'from-orange-500 to-red-500',
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    purple: 'from-purple-500 to-purple-600',
    red: 'from-red-500 to-red-600',
    teal: 'from-teal-500 to-teal-600',
  };

  const Icon = report.icon;

  return (
    <div className={`bg-gradient-to-br ${colorClasses[report.color]} text-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105`}>
      <div className="flex items-center space-x-3 mb-4">
        <Icon className="w-8 h-8" />
        <h3 className="text-lg font-medium">{report.title}</h3>
      </div>
      
      <div className="mb-2">
        <p className="text-3xl font-bold">{report.value}</p>
      </div>
    </div>
  );
};

export default ReportCard;