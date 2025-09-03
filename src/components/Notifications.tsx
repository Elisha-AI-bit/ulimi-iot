import React, { useState } from 'react';
import { AlertTriangle, X, Info } from 'lucide-react';
import NotificationItem from './NotificationItem';

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'warning' as const,
      title: 'High electricity usage detected',
      time: '09:50 AM',
      dismissible: true,
    },
    {
      id: 2,
      type: 'warning' as const,
      title: 'High electricity usage detected',
      time: '09:50 AM',
      dismissible: true,
    },
    {
      id: 3,
      type: 'warning' as const,
      title: 'High electricity usage detected',
      time: '09:50 AM',
      dismissible: true,
    },
    {
      id: 4,
      type: 'warning' as const,
      title: 'High electricity usage detected',
      time: '09:50 AM',
      dismissible: true,
    },
    {
      id: 5,
      type: 'info' as const,
      title: 'System maintenance scheduled',
      time: '09:30 AM',
      dismissible: true,
    },
  ]);

  const handleDismiss = (id: number) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h2 className="text-2xl font-bold text-gray-800">Notifications</h2>
          <span className="bg-red-500 text-white text-sm rounded-full w-6 h-6 flex items-center justify-center">
            {notifications.length}
          </span>
        </div>
        {notifications.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
          <Info className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No notifications</h3>
          <p className="text-gray-500">All caught up! No new alerts or updates.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onDismiss={() => handleDismiss(notification.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;