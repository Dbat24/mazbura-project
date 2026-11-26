import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0-100
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  label?: string;
  showPercentage?: boolean;
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      className,
      value,
      max = 100,
      size = 'md',
      animated = true,
      variant = 'default',
      label,
      showPercentage,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max(value, 0), max);
    const percentValue = (percentage / max) * 100;

    const sizeClasses = {
      sm: 'h-2',
      md: 'h-3',
      lg: 'h-4',
    };

    const variantClasses = {
      default: 'bg-signal-blue',
      success: 'bg-teal',
      warning: 'bg-yellow-500',
      danger: 'bg-red-500',
    };

    return (
      <div
        ref={ref}
        className={cn('flex flex-col gap-2', className)}
        {...props}
      >
        {label && (
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {label}
            </label>
            {showPercentage && (
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {Math.round(percentValue)}%
              </span>
            )}
          </div>
        )}
        <div className={cn(
          'w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden',
          sizeClasses[size]
        )}>
          <div
            className={cn(
              'h-full transition-all duration-300 rounded-full',
              variantClasses[variant],
              animated && 'animate-pulse'
            )}
            style={{ width: `${percentValue}%` }}
            role="progressbar"
            aria-valuenow={percentValue}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';

export { ProgressBar };
export type { ProgressBarProps };
