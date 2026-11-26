import React from 'react';
import { Spinner } from './Spinner';
import { cn } from '@/lib/utils';

interface PageLoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  message?: string;
  fullScreen?: boolean;
}

const PageLoader = React.forwardRef<HTMLDivElement, PageLoaderProps>(
  (
    {
      className,
      message = 'Loading...',
      fullScreen = true,
      ...props
    },
    ref
  ) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center justify-center gap-4',
        fullScreen && 'fixed inset-0 bg-white dark:bg-gray-900 z-50',
        !fullScreen && 'py-12',
        className
      )}
      {...props}
    >
      <Spinner size="lg" />
      {message && (
        <p className="text-base text-gray-600 dark:text-gray-400 font-medium">
          {message}
        </p>
      )}
    </div>
  )
);

PageLoader.displayName = 'PageLoader';

export { PageLoader };
export type { PageLoaderProps };
