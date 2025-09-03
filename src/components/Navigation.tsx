import React from 'react';
import { Home, Settings, Bell, BarChart3 } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: 'dashboard' | 'controls' | 'notifications' | 'reports') => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onPageChange }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'controls', label: 'Controls', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: 20 },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex space-x-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id as any)}
                className={`relative flex items-center space-x-2 px-4 py-4 text-sm font-medium transition-colors duration-200 border-b-2 ${
                  isActive
                    ? 'text-green-600 border-green-600'
                    : 'text-gray-600 border-transparent hover:text-green-600 hover:border-green-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="absolute top-0 right-4 py-4">
          <span className="text-sm text-gray-500">Ulimi IoT v1.0 - IoT Simulation</span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;