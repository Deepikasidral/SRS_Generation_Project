
import React from 'react';
import { useAppContext } from '../hooks/useAppContext';
import { cn } from '../utils/cn';
import { CheckCircle, XCircle, Info } from 'lucide-react';

const Notifications = () => {
  const { notifications } = useAppContext();

  const iconMap = {
    success: <CheckCircle className="h-5 w-5 text-green-500" />,
    error: <XCircle className="h-5 w-5 text-red-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />,
  };
  
  const colorMap = {
    success: 'bg-green-50 border-green-200 dark:bg-green-900/50 dark:border-green-700',
    error: 'bg-red-50 border-red-200 dark:bg-red-900/50 dark:border-red-700',
    info: 'bg-blue-50 border-blue-200 dark:bg-blue-900/50 dark:border-blue-700',
  }

  return (
    <div className="fixed top-5 right-5 z-50 flex flex-col gap-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={cn(
            'flex items-center gap-3 p-4 rounded-lg border shadow-lg animate-in slide-in-from-top-5',
             colorMap[notification.type]
          )}
        >
          {iconMap[notification.type]}
          <p className="text-sm font-medium text-foreground dark:text-dark-foreground">{notification.message}</p>
        </div>
      ))}
    </div>
  );
};

export default Notifications;
