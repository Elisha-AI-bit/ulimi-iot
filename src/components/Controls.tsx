import React, { useState } from 'react';
import { Lightbulb, Droplets, Settings } from 'lucide-react';
import DeviceControl from './DeviceControl';
import AutomationRules from './AutomationRules';

const Controls: React.FC = () => {
  const [devices, setDevices] = useState([
    { id: 'smart-light', name: 'Smart Light', icon: Lightbulb, enabled: false },
    { id: 'irrigation-pump', name: 'Irrigation Pump', icon: Droplets, enabled: false },
    { id: 'auto-irrigation', name: 'Auto Irrigation', icon: Settings, enabled: true },
  ]);

  const handleDeviceToggle = (deviceId: string) => {
    setDevices(prev => 
      prev.map(device => 
        device.id === deviceId 
          ? { ...device, enabled: !device.enabled }
          : device
      )
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Device Controls</h2>
        <div className="flex items-center space-x-2 bg-green-100 px-3 py-2 rounded-full">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-green-700 text-sm font-medium">Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {devices.map((device) => (
          <DeviceControl
            key={device.id}
            device={device}
            onToggle={() => handleDeviceToggle(device.id)}
          />
        ))}
      </div>

      <AutomationRules />
    </div>
  );
};

export default Controls;