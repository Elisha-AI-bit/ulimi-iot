import React from 'react';
import { AlertTriangle, X, Info, CheckCircle } from 'lucide-react';

interface NotificationItemProps {
  notification: {
    id: number;
    type: 'warning' | 'info' | 'success';
    title: string;
    time: string;
    dismissible: boolean;
  };
  onDismiss: () => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onDismiss }) => {
  const typeConfig = {
    warning: {
      bg: 'bg-yellow-50 border-yellow-200',
      icon: AlertTriangle,
      iconColor: 'text-yellow-600',
    },
    info: {
      bg: 'bg-blue-50 border-blue-200',
      icon: Info,
      iconColor: 'text-blue-600',
    },
    success: {
      bg: 'bg-green-50 border-green-200',
      icon: CheckCircle,
      iconColor: 'text-green-600',
    },
  };

  const config = typeConfig[notification.type];
  const Icon = config.icon;

  return (
    <div className={`${config.bg} border rounded-xl p-4 transition-all duration-200 hover:shadow-sm`}>
      <div className="flex items-start space-x-3">
        <Icon className={`w-5 h-5 ${config.iconColor} mt-0.5 flex-shrink-0`} />
        <div className="flex-1 min-w-0">
          <p className="text-gray-800 font-medium">{notification.title}</p>
          <p className="text-gray-500 text-sm mt-1">{notification.time}</p>
        </div>
        {notification.dismissible && (
          <button
            onClick={onDismiss}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default NotificationItem;