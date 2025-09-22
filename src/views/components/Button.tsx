/**
 * Button Component
 * 
 * A base Button component with multiple variants, sizes, and states.
 * Serves as a foundation for all button interactions in the application,
 * using the theme system and supporting accessibility features.
 */

import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '../../utils/classNames';
import { useTheme } from '../../controllers/useTheme';

// Button variants
export type ButtonVariant = 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'warning' 
  | 'error' 
  | 'ghost' 
  | 'outline' 
  | 'link';

// Button sizes
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Button states
export type ButtonState = 'default' | 'loading' | 'disabled' | 'success' | 'error';

// Button props interface
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  state?: ButtonState;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

// Button component
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      state = 'default',
      fullWidth = false,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      onClick,
      ...props
    },
    ref
  ) => {
    const { getColorValue } = useTheme();
    
    // Determine if button is disabled
    const isDisabled = disabled || loading || state === 'disabled';
    
    // Base button classes
    const baseClasses = [
      'inline-flex',
      'items-center',
      'justify-center',
      'font-medium',
      'rounded-md',
      'border',
      'transition-all',
      'duration-150',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-2',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:pointer-events-none',
    ];

    // Variant classes with theme support and fallbacks
    const variantClasses = {
      primary: [
        'bg-blue-600',
        'border-blue-600',
        'text-white',
        'hover:bg-blue-700',
        'hover:border-blue-700',
        'focus:ring-blue-500',
        'active:bg-blue-800',
      ],
      secondary: [
        'bg-gray-100',
        'border-gray-200',
        'text-gray-900',
        'hover:bg-gray-200',
        'hover:border-gray-300',
        'focus:ring-gray-500',
        'active:bg-gray-300',
      ],
      success: [
        'bg-green-600',
        'border-green-600',
        'text-white',
        'hover:bg-green-700',
        'hover:border-green-700',
        'focus:ring-green-500',
        'active:bg-green-800',
      ],
      warning: [
        'bg-yellow-600',
        'border-yellow-600',
        'text-white',
        'hover:bg-yellow-700',
        'hover:border-yellow-700',
        'focus:ring-yellow-500',
        'active:bg-yellow-800',
      ],
      error: [
        'bg-red-600',
        'border-red-600',
        'text-white',
        'hover:bg-red-700',
        'hover:border-red-700',
        'focus:ring-red-500',
        'active:bg-red-800',
      ],
      ghost: [
        'bg-transparent',
        'border-transparent',
        'text-blue-600',
        'hover:bg-blue-50',
        'hover:text-blue-700',
        'focus:ring-blue-500',
        'active:bg-blue-100',
      ],
      outline: [
        'bg-transparent',
        'border-blue-600',
        'text-blue-600',
        'hover:bg-blue-50',
        'hover:border-blue-700',
        'hover:text-blue-700',
        'focus:ring-blue-500',
        'active:bg-blue-100',
      ],
      link: [
        'bg-transparent',
        'border-transparent',
        'text-blue-600',
        'hover:text-blue-700',
        'hover:underline',
        'focus:ring-blue-500',
        'active:text-blue-800',
      ],
    };

    // Size classes
    const sizeClasses = {
      xs: ['px-2', 'py-1', 'text-xs', 'min-h-[1.5rem]'],
      sm: ['px-3', 'py-1.5', 'text-sm', 'min-h-[2rem]'],
      md: ['px-4', 'py-2', 'text-sm', 'min-h-[2.5rem]'],
      lg: ['px-6', 'py-3', 'text-base', 'min-h-[3rem]'],
      xl: ['px-8', 'py-4', 'text-lg', 'min-h-[3.5rem]'],
    };

    // State classes with theme support
    const stateClasses = {
      default: [],
      loading: ['cursor-wait'],
      disabled: ['opacity-50', 'cursor-not-allowed'],
      success: ['bg-green-600', 'border-green-600', 'text-white'],
      error: ['bg-red-600', 'border-red-600', 'text-white'],
    };

    // Full width classes
    const fullWidthClasses = fullWidth ? ['w-full'] : [];

    // Combine all classes
    const buttonClasses = cn(
      baseClasses,
      variantClasses[variant],
      sizeClasses[size],
      stateClasses[state],
      fullWidthClasses,
      className
    );

    // Handle click with loading state
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (isDisabled || loading) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    // Loading spinner component
    const LoadingSpinner = () => (
      <svg
        className="animate-spin -ml-1 mr-2 h-4 w-4"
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

    return (
      <button
        ref={ref}
        type="button"
        className={buttonClasses}
        disabled={isDisabled}
        onClick={handleClick}
        aria-disabled={isDisabled}
        {...props}
      >
        {loading && <LoadingSpinner />}
        {!loading && leftIcon && (
          <span className="mr-2 flex-shrink-0">{leftIcon}</span>
        )}
        {children && (
          <span className={loading ? 'opacity-0' : 'opacity-100'}>
            {children}
          </span>
        )}
        {!loading && rightIcon && (
          <span className="ml-2 flex-shrink-0">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

// Button group component for related buttons
export interface ButtonGroupProps {
  children: React.ReactNode;
  orientation?: 'horizontal' | 'vertical';
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({
  children,
  orientation = 'horizontal',
  spacing = 'sm',
  className,
}) => {
  const orientationClasses = {
    horizontal: 'flex-row',
    vertical: 'flex-col',
  };

  const spacingClasses = {
    none: '',
    sm: orientation === 'horizontal' ? 'space-x-1' : 'space-y-1',
    md: orientation === 'horizontal' ? 'space-x-2' : 'space-y-2',
    lg: orientation === 'horizontal' ? 'space-x-4' : 'space-y-4',
  };

  return (
    <div
      className={cn(
        'inline-flex',
        orientationClasses[orientation],
        spacingClasses[spacing],
        className
      )}
      role="group"
    >
      {children}
    </div>
  );
};

// Icon button component
export interface ButtonIconButtonProps extends Omit<ButtonProps, 'leftIcon' | 'rightIcon' | 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
}

export const IconButton = forwardRef<HTMLButtonElement, ButtonIconButtonProps>(
  ({ icon, 'aria-label': ariaLabel, size = 'md', ...props }, ref) => {
    const iconSizeClasses = {
      xs: 'h-4 w-4',
      sm: 'h-4 w-4',
      md: 'h-5 w-5',
      lg: 'h-6 w-6',
      xl: 'h-7 w-7',
    };

    return (
      <Button
        ref={ref}
        size={size}
        aria-label={ariaLabel}
        {...props}
      >
        <span className={iconSizeClasses[size]}>{icon}</span>
      </Button>
    );
  }
);

IconButton.displayName = 'IconButton';

// Export types
export type { ButtonProps, ButtonGroupProps, ButtonIconButtonProps };
