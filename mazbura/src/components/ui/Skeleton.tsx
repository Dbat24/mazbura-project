import React from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      className,
      variant = 'rectangular',
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      text: 'h-4 rounded',
      circular: 'h-10 w-10 rounded-full',
      rectangular: 'h-12 rounded',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'animate-pulse bg-gray-300 dark:bg-gray-700',
          variantClasses[variant],
          className
        )}
        {...props}
      />
    );
  }
);

Skeleton.displayName = 'Skeleton';

export { Skeleton };
export type { SkeletonProps };
