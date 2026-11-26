import React from 'react';
import { cn } from '@/lib/utils';

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      className,
      icon,
      title,
      description,
      action,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center justify-center gap-4 py-12 px-4 text-center',
        className
      )}
      {...props}
    >
      {icon && (
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gray-100 dark:bg-gray-800">
          {icon}
        </div>
      )}
      <div className="flex flex-col gap-2 max-w-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {description}
          </p>
        )}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-2 inline-flex items-center justify-center h-10 px-4 rounded-md bg-signal-blue text-white hover:bg-blue-700 transition-colors font-medium"
        >
          {action.label}
        </button>
      )}
    </div>
  )
);

EmptyState.displayName = 'EmptyState';

export { EmptyState };
export type { EmptyStateProps };
