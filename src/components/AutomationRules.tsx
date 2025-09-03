import React from 'react';

const AutomationRules: React.FC = () => {
  const rules = [
    'Auto-irrigation activates when soil moisture < 40%',
    'Irrigation stops automatically when soil moisture > 80%',
    'pH alerts trigger when levels fall outside 6.0-7.5 range',
    'Nutrient deficiency alerts for NPK levels below 30%',
    'Security alerts trigger for motion/smoke detection',
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Automation Rules</h3>
      <ul className="space-y-2">
        {rules.map((rule, index) => (
          <li key={index} className="flex items-start space-x-2">
            <span className="text-green-500 font-bold mt-1">•</span>
            <span className="text-gray-600">{rule}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AutomationRules;