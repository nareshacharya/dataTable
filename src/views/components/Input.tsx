/**
 * Input Component
 * 
 * A base Input component with different types, validation states, and styling
 * options for form inputs throughout the application.
 */

import React, { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '../../utils/classNames';
import { useTheme } from '../../controllers/useTheme';

// Input types
export type InputType = 
  | 'text' 
  | 'email' 
  | 'password' 
  | 'number' 
  | 'tel' 
  | 'url' 
  | 'search' 
  | 'date' 
  | 'time' 
  | 'datetime-local' 
  | 'month' 
  | 'week';

// Input sizes
export type InputSize = 'sm' | 'md' | 'lg';

// Input states
export type InputState = 'default' | 'error' | 'success' | 'warning' | 'disabled';

// Input props interface
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  type?: InputType;
  size?: InputSize;
  state?: InputState;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  warningText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  fullWidth?: boolean;
  required?: boolean;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  helperClassName?: string;
  onValueChange?: (value: string) => void;
}

// Input component
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      size = 'md',
      state = 'default',
      label,
      placeholder,
      helperText,
      errorText,
      successText,
      warningText,
      leftIcon,
      rightIcon,
      leftAddon,
      rightAddon,
      fullWidth = false,
      required = false,
      className,
      inputClassName,
      labelClassName,
      helperClassName,
      disabled,
      onChange,
      onValueChange,
      ...props
    },
    ref
  ) => {
    const { getColorValue } = useTheme();
    
    // Determine if input is disabled
    const isDisabled = disabled || state === 'disabled';
    
    // Determine current state based on props
    const currentState = errorText ? 'error' : successText ? 'success' : warningText ? 'warning' : state;
    
    // Base input classes
    const baseClasses = [
      'block',
      'w-full',
      'border',
      'rounded-md',
      'transition-colors',
      'duration-150',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-1',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:bg-gray-50',
      'disabled:text-gray-500',
    ];

    // Size classes
    const sizeClasses = {
      sm: ['px-3', 'py-1.5', 'text-sm'],
      md: ['px-3', 'py-2', 'text-sm'],
      lg: ['px-4', 'py-3', 'text-base'],
    };

    // State classes with theme support
    const stateClasses = {
      default: [
        'border-[var(--color-neutral-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-primary-500)]',
        'focus:ring-[var(--color-primary-500)]',
      ],
      error: [
        'border-[var(--color-error-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-error-500)]',
        'focus:ring-[var(--color-error-500)]',
        'bg-[var(--color-error-50)]',
      ],
      success: [
        'border-[var(--color-success-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-success-500)]',
        'focus:ring-[var(--color-success-500)]',
        'bg-[var(--color-success-50)]',
      ],
      warning: [
        'border-[var(--color-warning-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-warning-500)]',
        'focus:ring-[var(--color-warning-500)]',
        'bg-[var(--color-warning-50)]',
      ],
      disabled: [
        'border-[var(--color-neutral-200)]',
        'text-[var(--color-neutral-500)]',
        'placeholder-[var(--color-neutral-400)]',
        'bg-[var(--color-neutral-50)]',
        'cursor-not-allowed',
      ],
    };

    // Full width classes
    const fullWidthClasses = fullWidth ? ['w-full'] : [];

    // Icon padding classes
    const iconPaddingClasses = {
      left: leftIcon || leftAddon ? 'pl-10' : '',
      right: rightIcon || rightAddon ? 'pr-10' : '',
    };

    // Combine input classes
    const inputClasses = cn(
      baseClasses,
      sizeClasses[size],
      stateClasses[currentState],
      fullWidthClasses,
      iconPaddingClasses.left,
      iconPaddingClasses.right,
      inputClassName
    );

    // Handle change event
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(event);
      onValueChange?.(event.target.value);
    };

    // Get helper text
    const getHelperText = () => {
      if (errorText) return errorText;
      if (successText) return successText;
      if (warningText) return warningText;
      return helperText;
    };

    // Get helper text color with theme support
    const getHelperTextColor = () => {
      if (errorText) return 'text-[var(--color-error-600)]';
      if (successText) return 'text-[var(--color-success-600)]';
      if (warningText) return 'text-[var(--color-warning-600)]';
      return 'text-[var(--color-neutral-500)]';
    };

    return (
      <div className={cn('relative', className)}>
        {/* Label */}
        {label && (
          <label
            className={cn(
              'block',
              'text-sm',
              'font-medium',
              'text-[var(--color-neutral-700)]',
              'mb-1',
              isDisabled && 'text-[var(--color-neutral-400)]',
              labelClassName
            )}
          >
            {label}
            {required && (
              <span className="text-[var(--color-error-500)] ml-1" aria-label="required">
                *
              </span>
            )}
          </label>
        )}

        {/* Input container */}
        <div className="relative">
          {/* Left icon or addon */}
          {(leftIcon || leftAddon) && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-[var(--color-neutral-400)]">
                {leftIcon || leftAddon}
              </span>
            </div>
          )}

          {/* Input field */}
          <input
            ref={ref}
            type={type}
            className={inputClasses}
            placeholder={placeholder}
            disabled={isDisabled}
            onChange={handleChange}
            aria-invalid={currentState === 'error'}
            aria-describedby={getHelperText() ? `${props.id}-helper` : undefined}
            {...props}
          />

          {/* Right icon or addon */}
          {(rightIcon || rightAddon) && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-[var(--color-neutral-400)]">
                {rightIcon || rightAddon}
              </span>
            </div>
          )}
        </div>

        {/* Helper text */}
        {getHelperText() && (
          <p
            id={`${props.id}-helper`}
            className={cn(
              'mt-1',
              'text-sm',
              getHelperTextColor(),
              helperClassName
            )}
          >
            {getHelperText()}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

// Textarea component
export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  size?: InputSize;
  state?: InputState;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  warningText?: string;
  fullWidth?: boolean;
  required?: boolean;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  rows?: number;
  className?: string;
  textareaClassName?: string;
  labelClassName?: string;
  helperClassName?: string;
  onValueChange?: (value: string) => void;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      size = 'md',
      state = 'default',
      label,
      placeholder,
      helperText,
      errorText,
      successText,
      warningText,
      fullWidth = false,
      required = false,
      resize = 'vertical',
      rows = 3,
      className,
      textareaClassName,
      labelClassName,
      helperClassName,
      disabled,
      onChange,
      onValueChange,
      ...props
    },
    ref
  ) => {
    // Determine if textarea is disabled
    const isDisabled = disabled || state === 'disabled';
    
    // Determine current state based on props
    const currentState = errorText ? 'error' : successText ? 'success' : warningText ? 'warning' : state;
    
    // Base textarea classes
    const baseClasses = [
      'block',
      'w-full',
      'border',
      'rounded-md',
      'transition-colors',
      'duration-150',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-1',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:bg-gray-50',
      'disabled:text-gray-500',
    ];

    // Size classes
    const sizeClasses = {
      sm: ['px-3', 'py-1.5', 'text-sm'],
      md: ['px-3', 'py-2', 'text-sm'],
      lg: ['px-4', 'py-3', 'text-base'],
    };

    // State classes with theme support
    const stateClasses = {
      default: [
        'border-[var(--color-neutral-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-primary-500)]',
        'focus:ring-[var(--color-primary-500)]',
      ],
      error: [
        'border-[var(--color-error-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-error-500)]',
        'focus:ring-[var(--color-error-500)]',
        'bg-[var(--color-error-50)]',
      ],
      success: [
        'border-[var(--color-success-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-success-500)]',
        'focus:ring-[var(--color-success-500)]',
        'bg-[var(--color-success-50)]',
      ],
      warning: [
        'border-[var(--color-warning-300)]',
        'text-[var(--color-neutral-900)]',
        'placeholder-[var(--color-neutral-400)]',
        'focus:border-[var(--color-warning-500)]',
        'focus:ring-[var(--color-warning-500)]',
        'bg-[var(--color-warning-50)]',
      ],
      disabled: [
        'border-[var(--color-neutral-200)]',
        'text-[var(--color-neutral-500)]',
        'placeholder-[var(--color-neutral-400)]',
        'bg-[var(--color-neutral-50)]',
        'cursor-not-allowed',
      ],
    };

    // Resize classes
    const resizeClasses = {
      none: 'resize-none',
      vertical: 'resize-y',
      horizontal: 'resize-x',
      both: 'resize',
    };

    // Full width classes
    const fullWidthClasses = fullWidth ? ['w-full'] : [];

    // Combine textarea classes
    const textareaClasses = cn(
      baseClasses,
      sizeClasses[size],
      stateClasses[currentState],
      resizeClasses[resize],
      fullWidthClasses,
      textareaClassName
    );

    // Handle change event
    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(event);
      onValueChange?.(event.target.value);
    };

    // Get helper text
    const getHelperText = () => {
      if (errorText) return errorText;
      if (successText) return successText;
      if (warningText) return warningText;
      return helperText;
    };

    // Get helper text color with theme support
    const getHelperTextColor = () => {
      if (errorText) return 'text-[var(--color-error-600)]';
      if (successText) return 'text-[var(--color-success-600)]';
      if (warningText) return 'text-[var(--color-warning-600)]';
      return 'text-[var(--color-neutral-500)]';
    };

    return (
      <div className={cn('relative', className)}>
        {/* Label */}
        {label && (
          <label
            className={cn(
              'block',
              'text-sm',
              'font-medium',
              'text-[var(--color-neutral-700)]',
              'mb-1',
              isDisabled && 'text-[var(--color-neutral-400)]',
              labelClassName
            )}
          >
            {label}
            {required && (
              <span className="text-[var(--color-error-500)] ml-1" aria-label="required">
                *
              </span>
            )}
          </label>
        )}

        {/* Textarea field */}
        <textarea
          ref={ref}
          className={textareaClasses}
          placeholder={placeholder}
          disabled={isDisabled}
          rows={rows}
          onChange={handleChange}
          aria-invalid={currentState === 'error'}
          aria-describedby={getHelperText() ? `${props.id}-helper` : undefined}
          {...props}
        />

        {/* Helper text */}
        {getHelperText() && (
          <p
            id={`${props.id}-helper`}
            className={cn(
              'mt-1',
              'text-sm',
              getHelperTextColor(),
              helperClassName
            )}
          >
            {getHelperText()}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

// Select component
export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: InputSize;
  state?: InputState;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorText?: string;
  successText?: string;
  warningText?: string;
  fullWidth?: boolean;
  required?: boolean;
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  className?: string;
  selectClassName?: string;
  labelClassName?: string;
  helperClassName?: string;
  onValueChange?: (value: string) => void;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      size = 'md',
      state = 'default',
      label,
      placeholder,
      helperText,
      errorText,
      successText,
      warningText,
      fullWidth = false,
      required = false,
      options,
      className,
      selectClassName,
      labelClassName,
      helperClassName,
      disabled,
      onChange,
      onValueChange,
      ...props
    },
    ref
  ) => {
    // Determine if select is disabled
    const isDisabled = disabled || state === 'disabled';
    
    // Determine current state based on props
    const currentState = errorText ? 'error' : successText ? 'success' : warningText ? 'warning' : state;
    
    // Base select classes
    const baseClasses = [
      'block',
      'w-full',
      'border',
      'rounded-md',
      'transition-colors',
      'duration-150',
      'ease-in-out',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-offset-1',
      'disabled:opacity-50',
      'disabled:cursor-not-allowed',
      'disabled:bg-gray-50',
      'disabled:text-gray-500',
      'appearance-none',
      'bg-white',
      'pr-10',
    ];

    // Size classes
    const sizeClasses = {
      sm: ['px-3', 'py-1.5', 'text-sm'],
      md: ['px-3', 'py-2', 'text-sm'],
      lg: ['px-4', 'py-3', 'text-base'],
    };

    // State classes
    const stateClasses = {
      default: [
        'border-gray-300',
        'text-gray-900',
        'focus:border-primary-500',
        'focus:ring-primary-500',
      ],
      error: [
        'border-error-300',
        'text-gray-900',
        'focus:border-error-500',
        'focus:ring-error-500',
        'bg-error-50',
      ],
      success: [
        'border-success-300',
        'text-gray-900',
        'focus:border-success-500',
        'focus:ring-success-500',
        'bg-success-50',
      ],
      warning: [
        'border-warning-300',
        'text-gray-900',
        'focus:border-warning-500',
        'focus:ring-warning-500',
        'bg-warning-50',
      ],
      disabled: [
        'border-gray-200',
        'text-gray-500',
        'bg-gray-50',
        'cursor-not-allowed',
      ],
    };

    // Full width classes
    const fullWidthClasses = fullWidth ? ['w-full'] : [];

    // Combine select classes
    const selectClasses = cn(
      baseClasses,
      sizeClasses[size],
      stateClasses[currentState],
      fullWidthClasses,
      selectClassName
    );

    // Handle change event
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      onChange?.(event);
      onValueChange?.(event.target.value);
    };

    // Get helper text
    const getHelperText = () => {
      if (errorText) return errorText;
      if (successText) return successText;
      if (warningText) return warningText;
      return helperText;
    };

    // Get helper text color with theme support
    const getHelperTextColor = () => {
      if (errorText) return 'text-[var(--color-error-600)]';
      if (successText) return 'text-[var(--color-success-600)]';
      if (warningText) return 'text-[var(--color-warning-600)]';
      return 'text-[var(--color-neutral-500)]';
    };

    return (
      <div className={cn('relative', className)}>
        {/* Label */}
        {label && (
          <label
            className={cn(
              'block',
              'text-sm',
              'font-medium',
              'text-[var(--color-neutral-700)]',
              'mb-1',
              isDisabled && 'text-[var(--color-neutral-400)]',
              labelClassName
            )}
          >
            {label}
            {required && (
              <span className="text-[var(--color-error-500)] ml-1" aria-label="required">
                *
              </span>
            )}
          </label>
        )}

        {/* Select container */}
        <div className="relative">
          {/* Select field */}
          <select
            ref={ref}
            className={selectClasses}
            disabled={isDisabled}
            onChange={handleChange}
            aria-invalid={currentState === 'error'}
            aria-describedby={getHelperText() ? `${props.id}-helper` : undefined}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>

          {/* Dropdown arrow */}
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <svg
              className="h-5 w-5 text-[var(--color-neutral-400)]"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>

        {/* Helper text */}
        {getHelperText() && (
          <p
            id={`${props.id}-helper`}
            className={cn(
              'mt-1',
              'text-sm',
              getHelperTextColor(),
              helperClassName
            )}
          >
            {getHelperText()}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

// Export types and components
export type { InputProps, TextareaProps, SelectProps };
export { Input, Textarea, Select };
