import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

const SystemPerformance: React.FC = () => {
  const performanceItems = [
    { label: 'Temperature range: Optimal', status: 'good' },
    { label: 'Soil moisture: Needs attention', status: 'warning' },
    { label: 'Soil pH: Optimal range', status: 'good' },
    { label: 'NPK levels: Balanced', status: 'good' },
    { label: 'Power efficiency: Normal', status: 'good' },
    { label: 'Security status: Some alerts', status: 'warning' },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">System Performance</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {performanceItems.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              {item.status === 'good' ? (
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0" />
              )}
              <span className={`text-sm ${
                item.status === 'good' ? 'text-green-700' : 'text-yellow-700'
              }`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
          <h4 className="font-semibold mb-2">Overall Health</h4>
          <div className="flex items-center space-x-2">
            <div className="w-full bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
            <span className="text-sm font-medium">85%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemPerformance;