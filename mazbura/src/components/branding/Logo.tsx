import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps extends React.SVGAttributes<SVGSVGElement> {
  variant?: 'mark' | 'full' | 'recording' | 'favicon';
  size?: number;
}

/**
 * LogoMark - MZ monogram in dark navy square
 */
export const LogoMark = React.forwardRef<SVGSVGElement, LogoProps>(
  ({ className, size = 48, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('flex-shrink-0', className)}
      {...props}
    >
      {/* Background */}
      <rect width="48" height="48" rx="8" fill="#1B2B4B" />
      
      {/* M Letter */}
      <path
        d="M12 16V32H16V22L20 28L24 22V32H28V16H24L20 22L16 16H12Z"
        fill="#4A90D9"
      />
      
      {/* Z Letter */}
      <path
        d="M30 16H38V20L34 28H38V32H30V28L34 20H30V16Z"
        fill="#4A90D9"
      />
      
      {/* Teal underline */}
      <rect y="36" width="48" height="2" fill="#00C9A7" />
    </svg>
  )
);

LogoMark.displayName = 'LogoMark';

/**
 * LogoFull - MZ monogram with "Mazbura" text
 */
export const LogoFull = React.forwardRef<SVGSVGElement, LogoProps>(
  ({ className, size = 200, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size * 0.3}
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('w-auto', className)}
      {...props}
    >
      {/* Logo mark on left */}
      <rect width="60" height="60" rx="4" fill="#1B2B4B" />
      
      {/* M Letter */}
      <path
        d="M12 18V42H16V28L20 34L24 28V42H28V18H24L20 24L16 18H12Z"
        fill="#4A90D9"
      />
      
      {/* Z Letter */}
      <path
        d="M32 18H40V22L36 34H40V42H32V38L36 22H32V18Z"
        fill="#4A90D9"
      />
      
      {/* Teal underline on mark */}
      <rect y="54" width="60" height="2" fill="#00C9A7" />
      
      {/* Text: Mazbura */}
      <text
        x="75"
        y="42"
        fontSize="32"
        fontWeight="700"
        fill="#1B2B4B"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        Mazbura
      </text>
    </svg>
  )
);

LogoFull.displayName = 'LogoFull';

/**
 * LogoRecording - MZ with recording indicator
 */
export const LogoRecording = React.forwardRef<SVGSVGElement, LogoProps>(
  ({ className, size = 48, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('flex-shrink-0', className)}
      {...props}
    >
      {/* Background */}
      <rect width="48" height="48" rx="8" fill="#1B2B4B" />
      
      {/* M Letter */}
      <path
        d="M12 16V32H16V22L20 28L24 22V32H28V16H24L20 22L16 16H12Z"
        fill="#4A90D9"
      />
      
      {/* Z Letter */}
      <path
        d="M30 16H38V20L34 28H38V32H30V28L34 20H30V16Z"
        fill="#4A90D9"
      />
      
      {/* Teal underline */}
      <rect y="36" width="48" height="2" fill="#00C9A7" />
      
      {/* Recording indicator - pulsing red circle */}
      <circle cx="40" cy="8" r="4" fill="#EF4444" />
      <animate
        attributeName="r"
        values="4;5;4"
        dur="1.5s"
        repeatCount="indefinite"
      />
    </svg>
  )
);

LogoRecording.displayName = 'LogoRecording';

/**
 * LogoFavicon - Minimal MZ for favicon
 */
export const LogoFavicon = React.forwardRef<SVGSVGElement, LogoProps>(
  ({ className, size = 32, ...props }, ref) => (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('flex-shrink-0', className)}
      {...props}
    >
      {/* Background */}
      <rect width="32" height="32" rx="6" fill="#1B2B4B" />
      
      {/* M Letter */}
      <path
        d="M8 12V24H10V17L12 20L14 17V24H16V12H14L12 15L10 12H8Z"
        fill="#4A90D9"
      />
      
      {/* Z Letter */}
      <path
        d="M18 12H24V14L21 20H24V24H18V22L21 14H18V12Z"
        fill="#4A90D9"
      />
      
      {/* Teal underline */}
      <rect y="26" width="32" height="1" fill="#00C9A7" />
    </svg>
  )
);

LogoFavicon.displayName = 'LogoFavicon';

/**
 * Logo component - renders appropriate variant
 */
export const Logo = React.forwardRef<SVGSVGElement, LogoProps>(
  ({ variant = 'mark', size, ...props }, ref) => {
    switch (variant) {
      case 'full':
        return <LogoFull ref={ref} size={size} {...props} />;
      case 'recording':
        return <LogoRecording ref={ref} size={size} {...props} />;
      case 'favicon':
        return <LogoFavicon ref={ref} size={size} {...props} />;
      case 'mark':
      default:
        return <LogoMark ref={ref} size={size} {...props} />;
    }
  }
);

Logo.displayName = 'Logo';

export type { LogoProps };
