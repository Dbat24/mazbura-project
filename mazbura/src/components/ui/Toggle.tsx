import React from 'react';
import { cn } from '@/lib/utils';

interface ToggleProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      className,
      label,
      description,
      size = 'md',
      checked,
      onChange,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'h-5 w-9',
      md: 'h-6 w-11',
      lg: 'h-7 w-13',
    };

    const toggleSize = {
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
    };

    return (
      <div className="flex items-start gap-3">
        <div className="flex items-center h-full pt-0.5">
          <input
            ref={ref}
            type="checkbox"
            className="sr-only"
            checked={checked}
            onChange={onChange}
            {...props}
          />
          <button
            type="button"
            onClick={() => {
              const newValue = !checked;
              onChange?.({
                target: { checked: newValue },
              } as any);
            }}
            className={cn(
              'relative inline-flex flex-shrink-0 rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-signal-blue',
              sizeClasses[size],
              checked
                ? 'bg-signal-blue'
                : 'bg-gray-300 dark:bg-gray-600',
              className
            )}
            aria-pressed={checked}
            role="switch"
          >
            <span
              className={cn(
                'pointer-events-none inline-block rounded-full bg-white shadow-lg transform transition-transform',
                toggleSize[size],
                checked ? 'translate-x-5' : 'translate-x-0'
              )}
            />
          </button>
        </div>
        {label && (
          <div className="flex flex-col gap-0.5">
            <label className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {label}
            </label>
            {description && (
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';

export { Toggle };
export type { ToggleProps };
