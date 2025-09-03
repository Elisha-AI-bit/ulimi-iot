import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface Device {
  id: string;
  name: string;
  icon: LucideIcon;
  enabled: boolean;
}

interface DeviceControlProps {
  device: Device;
  onToggle: () => void;
}

const DeviceControl: React.FC<DeviceControlProps> = ({ device, onToggle }) => {
  const Icon = device.icon;
  const isSpecial = device.id === 'auto-irrigation';

  return (
    <div className={`border rounded-xl p-6 transition-all duration-200 hover:shadow-md ${
      isSpecial 
        ? 'bg-green-50 border-green-200' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="flex flex-col items-center space-y-4">
        <div className={`p-4 rounded-full ${
          device.enabled 
            ? isSpecial ? 'bg-green-500' : 'bg-blue-500'
            : 'bg-gray-300'
        } transition-colors duration-200`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="text-lg font-semibold text-gray-800 text-center">
          {device.name}
        </h3>
        
        <button
          onClick={onToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
            device.enabled 
              ? isSpecial ? 'bg-green-500' : 'bg-blue-500'
              : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
              device.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
        
        <span className={`text-sm font-medium ${
          device.enabled 
            ? isSpecial ? 'text-green-600' : 'text-blue-600'
            : 'text-gray-500'
        }`}>
          {device.enabled ? 'ON' : 'OFF'}
        </span>
      </div>
    </div>
  );
};

export default DeviceControl;