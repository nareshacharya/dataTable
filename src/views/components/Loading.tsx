/**
 * Loading Component
 * 
 * A Loading component with different variants (spinner, skeleton, etc.) for
 * various loading states throughout the application.
 */

import React from 'react';
import { cn } from '../../utils/classNames';

// Loading variants
export type LoadingVariant = 'spinner' | 'skeleton' | 'dots' | 'pulse' | 'bars' | 'ripple';

// Loading sizes
export type LoadingSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Loading colors
export type LoadingColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'white' | 'gray';

// Loading props interface
export interface LoadingProps {
  variant?: LoadingVariant;
  size?: LoadingSize;
  color?: LoadingColor;
  text?: string;
  fullScreen?: boolean;
  overlay?: boolean;
  className?: string;
  textClassName?: string;
}

// Loading component
export const Loading: React.FC<LoadingProps> = ({
  variant = 'spinner',
  size = 'md',
  color = 'primary',
  text,
  fullScreen = false,
  overlay = false,
  className,
  textClassName,
}) => {
  // Size classes
  const sizeClasses = {
    xs: 'h-4 w-4',
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  // Color classes
  const colorClasses = {
    primary: 'text-primary-600',
    secondary: 'text-secondary-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600',
    white: 'text-white',
    gray: 'text-gray-600',
  };

  // Text size classes
  const textSizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  // Spinner component
  const Spinner = () => (
    <svg
      className={cn('animate-spin', sizeClasses[size], colorClasses[color])}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  // Dots component
  const Dots = () => (
    <div className={cn('flex space-x-1', sizeClasses[size])}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(
            'rounded-full animate-pulse',
            colorClasses[color],
            size === 'xs' && 'h-1 w-1',
            size === 'sm' && 'h-1.5 w-1.5',
            size === 'md' && 'h-2 w-2',
            size === 'lg' && 'h-3 w-3',
            size === 'xl' && 'h-4 w-4'
          )}
          style={{
            animationDelay: `${i * 0.2}s`,
            animationDuration: '1s',
          }}
        />
      ))}
    </div>
  );

  // Bars component
  const Bars = () => (
    <div className={cn('flex space-x-1', sizeClasses[size])}>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={cn(
            'animate-pulse',
            colorClasses[color],
            size === 'xs' && 'h-3 w-0.5',
            size === 'sm' && 'h-4 w-1',
            size === 'md' && 'h-6 w-1',
            size === 'lg' && 'h-8 w-1.5',
            size === 'xl' && 'h-12 w-2'
          )}
          style={{
            animationDelay: `${i * 0.1}s`,
            animationDuration: '0.8s',
          }}
        />
      ))}
    </div>
  );

  // Ripple component
  const Ripple = () => (
    <div className={cn('relative', sizeClasses[size])}>
      <div
        className={cn(
          'absolute inset-0 rounded-full border-2 animate-ping',
          colorClasses[color],
          'border-current'
        )}
      />
      <div
        className={cn(
          'absolute inset-0 rounded-full border-2 animate-ping',
          colorClasses[color],
          'border-current'
        )}
        style={{ animationDelay: '0.5s' }}
      />
    </div>
  );

  // Pulse component
  const Pulse = () => (
    <div
      className={cn(
        'rounded-full animate-pulse',
        sizeClasses[size],
        colorClasses[color],
        'bg-current'
      )}
    />
  );

  // Skeleton component
  const Skeleton = () => (
    <div className={cn('animate-pulse', sizeClasses[size])}>
      <div className={cn('rounded bg-gray-300', sizeClasses[size])} />
    </div>
  );

  // Render loading component based on variant
  const renderLoadingComponent = () => {
    switch (variant) {
      case 'spinner':
        return <Spinner />;
      case 'dots':
        return <Dots />;
      case 'bars':
        return <Bars />;
      case 'ripple':
        return <Ripple />;
      case 'pulse':
        return <Pulse />;
      case 'skeleton':
        return <Skeleton />;
      default:
        return <Spinner />;
    }
  };

  // Loading content
  const loadingContent = (
    <div className={cn('flex flex-col items-center justify-center space-y-2', className)}>
      {renderLoadingComponent()}
      {text && (
        <p className={cn('text-center', textSizeClasses[size], colorClasses[color], textClassName)}>
          {text}
        </p>
      )}
    </div>
  );

  // Full screen loading
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-75">
        {loadingContent}
      </div>
    );
  }

  // Overlay loading
  if (overlay) {
    return (
      <div className="absolute inset-0 z-10 flex items-center justify-center bg-white bg-opacity-75">
        {loadingContent}
      </div>
    );
  }

  // Default loading
  return loadingContent;
};

// Skeleton loader for content
export interface SkeletonLoaderProps {
  lines?: number;
  width?: string | string[];
  height?: string;
  className?: string;
  animate?: boolean;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  lines = 3,
  width = '100%',
  height = '1rem',
  className,
  animate = true,
}) => {
  const widths = Array.isArray(width) ? width : Array(lines).fill(width);

  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={cn(
            'rounded bg-gray-300',
            animate && 'animate-pulse'
          )}
          style={{
            width: widths[index] || width,
            height,
          }}
        />
      ))}
    </div>
  );
};

// Table skeleton loader
export interface TableSkeletonProps {
  rows?: number;
  columns?: number;
  className?: string;
}

export const TableSkeleton: React.FC<TableSkeletonProps> = ({
  rows = 5,
  columns = 4,
  className,
}) => {
  return (
    <div className={cn('w-full', className)}>
      {/* Header skeleton */}
      <div className="flex space-x-4 mb-4">
        {Array.from({ length: columns }).map((_, index) => (
          <div
            key={`header-${index}`}
            className="flex-1 h-4 bg-gray-300 rounded animate-pulse"
          />
        ))}
      </div>
      
      {/* Rows skeleton */}
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={`row-${rowIndex}`} className="flex space-x-4">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div
                key={`cell-${rowIndex}-${colIndex}`}
                className="flex-1 h-3 bg-gray-200 rounded animate-pulse"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

// Card skeleton loader
export interface CardSkeletonProps {
  className?: string;
  showImage?: boolean;
  showActions?: boolean;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = ({
  className,
  showImage = true,
  showActions = true,
}) => {
  return (
    <div className={cn('p-6 border border-gray-200 rounded-lg', className)}>
      {showImage && (
        <div className="w-full h-48 bg-gray-300 rounded-lg mb-4 animate-pulse" />
      )}
      
      <div className="space-y-3">
        <div className="h-4 bg-gray-300 rounded animate-pulse" />
        <div className="h-4 bg-gray-300 rounded w-3/4 animate-pulse" />
        <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
      </div>
      
      {showActions && (
        <div className="flex space-x-2 mt-4">
          <div className="h-8 bg-gray-300 rounded w-20 animate-pulse" />
          <div className="h-8 bg-gray-300 rounded w-16 animate-pulse" />
        </div>
      )}
    </div>
  );
};

// Loading states for different components
export const LoadingStates = {
  // Button loading state
  Button: ({ size = 'md' }: { size?: LoadingSize }) => (
    <Loading variant="spinner" size={size} color="white" />
  ),
  
  // Input loading state
  Input: ({ size = 'md' }: { size?: LoadingSize }) => (
    <Loading variant="spinner" size={size} color="gray" />
  ),
  
  // Table loading state
  Table: ({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) => (
    <TableSkeleton rows={rows} columns={columns} />
  ),
  
  // Card loading state
  Card: ({ showImage = true, showActions = true }: { showImage?: boolean; showActions?: boolean }) => (
    <CardSkeleton showImage={showImage} showActions={showActions} />
  ),
  
  // Page loading state
  Page: ({ text = 'Loading...' }: { text?: string }) => (
    <Loading variant="spinner" size="lg" text={text} fullScreen />
  ),
  
  // Inline loading state
  Inline: ({ text, size = 'sm' }: { text?: string; size?: LoadingSize }) => (
    <Loading variant="spinner" size={size} text={text} />
  ),
};

// Export types
export type { LoadingProps, SkeletonLoaderProps, TableSkeletonProps, CardSkeletonProps };
