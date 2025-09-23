
import React from 'react';
import { cn } from '../../utils/cn';
import { DocumentStatus } from '../../types';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  status: DocumentStatus;
}

const Badge: React.FC<BadgeProps> = ({ className, status, ...props }) => {
  const statusClasses = {
    [DocumentStatus.DRAFT]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300 border-yellow-400/50',
    [DocumentStatus.IN_REVIEW]: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 border-blue-400/50',
    [DocumentStatus.APPROVED]: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300 border-green-400/50',
    [DocumentStatus.ARCHIVED]: 'bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-400 border-gray-400/50',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        statusClasses[status],
        className
      )}
      {...props}
    >
      {status}
    </div>
  );
};

export { Badge };
