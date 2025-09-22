/**
 * Components Index
 * 
 * This file serves as the main components export point, providing centralized
 * access to all base UI components for easy importing and consistent usage.
 */

import type { ButtonProps } from './Button';
import type { InputProps } from './Input';
import type { ModalProps } from './Modal';
import type { IconProps } from './Icon';

// Button components
export {
  type ButtonVariant,
  type ButtonSize,
  type ButtonState,
  type ButtonProps,
  type ButtonGroupProps,
  type ButtonIconButtonProps,
  Button,
  ButtonGroup,
  IconButton,
} from './Button';

// Input components
export {
  type InputType,
  type InputSize,
  type InputState,
  type InputProps,
  type TextareaProps,
  type SelectProps,
  Input,
  Textarea,
  Select,
} from './Input';

// Loading components
export {
  type LoadingVariant,
  type LoadingSize,
  type LoadingColor,
  type LoadingProps,
  type SkeletonLoaderProps,
  type TableSkeletonProps,
  type CardSkeletonProps,
  Loading,
  SkeletonLoader,
  TableSkeleton,
  CardSkeleton,
  LoadingStates,
} from './Loading';

// Modal components
export {
  type ModalSize,
  type ModalVariant,
  type ModalProps,
  type ConfirmationModalProps,
  type AlertModalProps,
  Modal,
  ConfirmationModal,
  AlertModal,
  useModal,
} from './Modal';

// Icon components
export {
  type IconSize,
  type IconVariant,
  type IconProps,
  type IconButtonProps,
  type IconGroupProps,
  Icon,
  IconButton,
  IconGroup,
} from './Icon';

// Component factory functions
export const createComponentFactory = () => {
  return {
    // Button factory
    createButton: (props: Partial<ButtonProps>) => ({
      variant: 'primary' as const,
      size: 'md' as const,
      state: 'default' as const,
      fullWidth: false,
      loading: false,
      className: '',
      ...props,
    }),
    
    // Input factory
    createInput: (props: Partial<InputProps>) => ({
      type: 'text' as const,
      size: 'md' as const,
      state: 'default' as const,
      fullWidth: false,
      required: false,
      className: '',
      inputClassName: '',
      ...props,
    }),
    
    // Modal factory
    createModal: (props: Partial<ModalProps>) => ({
      isOpen: false,
      onClose: () => {},
      size: 'md' as const,
      variant: 'centered' as const,
      closeOnOverlayClick: true,
      closeOnEscape: true,
      showCloseButton: true,
      showHeader: true,
      showFooter: false,
      preventScroll: true,
      focusTrap: true,
      className: '',
      ...props,
    }),
    
    // Icon factory
    createIcon: (props: Partial<IconProps>) => ({
      name: '',
      size: 'md' as const,
      variant: 'outline' as const,
      strokeWidth: 2,
      'aria-hidden': true,
      ...props,
    }),
  };
};

// Component utility functions
export const componentUtils = {
  // Get component size classes
  getSizeClasses: (size: string) => {
    const sizeMap = {
      xs: 'h-3 w-3 text-xs',
      sm: 'h-4 w-4 text-sm',
      md: 'h-5 w-5 text-base',
      lg: 'h-6 w-6 text-lg',
      xl: 'h-8 w-8 text-xl',
      '2xl': 'h-10 w-10 text-2xl',
      '3xl': 'h-12 w-12 text-3xl',
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  },
  
  // Get component color classes
  getColorClasses: (color: string) => {
    const colorMap = {
      primary: 'text-primary-600 bg-primary-50 border-primary-200',
      secondary: 'text-secondary-600 bg-secondary-50 border-secondary-200',
      success: 'text-success-600 bg-success-50 border-success-200',
      warning: 'text-warning-600 bg-warning-50 border-warning-200',
      error: 'text-error-600 bg-error-50 border-error-200',
      gray: 'text-gray-600 bg-gray-50 border-gray-200',
      white: 'text-white bg-white border-gray-200',
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.gray;
  },
  
  // Get component state classes
  getStateClasses: (state: string) => {
    const stateMap = {
      default: 'opacity-100',
      loading: 'opacity-75 cursor-wait',
      disabled: 'opacity-50 cursor-not-allowed',
      success: 'opacity-100 text-success-600',
      error: 'opacity-100 text-error-600',
      warning: 'opacity-100 text-warning-600',
    };
    return stateMap[state as keyof typeof stateMap] || stateMap.default;
  },
  
  // Get component variant classes
  getVariantClasses: (variant: string) => {
    const variantMap = {
      primary: 'bg-primary-600 text-white border-primary-600 hover:bg-primary-700',
      secondary: 'bg-secondary-100 text-secondary-900 border-secondary-200 hover:bg-secondary-200',
      success: 'bg-success-600 text-white border-success-600 hover:bg-success-700',
      warning: 'bg-warning-600 text-white border-warning-600 hover:bg-warning-700',
      error: 'bg-error-600 text-white border-error-600 hover:bg-error-700',
      ghost: 'bg-transparent text-primary-600 border-transparent hover:bg-primary-50',
      outline: 'bg-transparent text-primary-600 border-primary-600 hover:bg-primary-50',
      link: 'bg-transparent text-primary-600 border-transparent hover:underline',
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.primary;
  },
};

// Component validation functions
export const componentValidation = {
  // Validate button props
  validateButton: (props: Partial<ButtonProps>): string[] => {
    const errors: string[] = [];
    
    if (props.variant && !['primary', 'secondary', 'success', 'warning', 'error', 'ghost', 'outline', 'link'].includes(props.variant)) {
      errors.push('Invalid button variant');
    }
    
    if (props.size && !['xs', 'sm', 'md', 'lg', 'xl'].includes(props.size)) {
      errors.push('Invalid button size');
    }
    
    if (props.state && !['default', 'loading', 'disabled', 'success', 'error'].includes(props.state)) {
      errors.push('Invalid button state');
    }
    
    return errors;
  },
  
  // Validate input props
  validateInput: (props: Partial<InputProps>): string[] => {
    const errors: string[] = [];
    
    if (props.type && !['text', 'email', 'password', 'number', 'tel', 'url', 'search', 'date', 'time', 'datetime-local', 'month', 'week'].includes(props.type)) {
      errors.push('Invalid input type');
    }
    
    if (props.size && !['sm', 'md', 'lg'].includes(props.size)) {
      errors.push('Invalid input size');
    }
    
    if (props.state && !['default', 'error', 'success', 'warning', 'disabled'].includes(props.state)) {
      errors.push('Invalid input state');
    }
    
    return errors;
  },
  
  // Validate modal props
  validateModal: (props: Partial<ModalProps>): string[] => {
    const errors: string[] = [];
    
    if (props.size && !['xs', 'sm', 'md', 'lg', 'xl', 'full'].includes(props.size)) {
      errors.push('Invalid modal size');
    }
    
    if (props.variant && !['default', 'centered', 'bottom', 'top', 'left', 'right'].includes(props.variant)) {
      errors.push('Invalid modal variant');
    }
    
    return errors;
  },
  
  // Validate icon props
  validateIcon: (props: Partial<IconProps>): string[] => {
    const errors: string[] = [];
    
    if (props.size && !['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'].includes(props.size)) {
      errors.push('Invalid icon size');
    }
    
    if (props.variant && !['outline', 'solid', 'duotone'].includes(props.variant)) {
      errors.push('Invalid icon variant');
    }
    
    return errors;
  },
};

// Component constants
export const COMPONENT_CONSTANTS = {
  // Default sizes
  DEFAULT_SIZES: {
    button: 'md',
    input: 'md',
    modal: 'md',
    icon: 'md',
    loading: 'md',
  },
  
  // Default variants
  DEFAULT_VARIANTS: {
    button: 'primary',
    input: 'default',
    modal: 'centered',
    icon: 'outline',
    loading: 'spinner',
  },
  
  // Default states
  DEFAULT_STATES: {
    button: 'default',
    input: 'default',
    loading: 'default',
  },
  
  // Available options
  AVAILABLE_OPTIONS: {
    buttonVariants: ['primary', 'secondary', 'success', 'warning', 'error', 'ghost', 'outline', 'link'],
    buttonSizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    buttonStates: ['default', 'loading', 'disabled', 'success', 'error'],
    inputTypes: ['text', 'email', 'password', 'number', 'tel', 'url', 'search', 'date', 'time', 'datetime-local', 'month', 'week'],
    inputSizes: ['sm', 'md', 'lg'],
    inputStates: ['default', 'error', 'success', 'warning', 'disabled'],
    modalSizes: ['xs', 'sm', 'md', 'lg', 'xl', 'full'],
    modalVariants: ['default', 'centered', 'bottom', 'top', 'left', 'right'],
    iconSizes: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'],
    iconVariants: ['outline', 'solid', 'duotone'],
    loadingVariants: ['spinner', 'skeleton', 'dots', 'pulse', 'bars', 'ripple'],
    loadingSizes: ['xs', 'sm', 'md', 'lg', 'xl'],
    loadingColors: ['primary', 'secondary', 'success', 'warning', 'error', 'white', 'gray'],
  },
};

// Export all components and utilities
export {
  createComponentFactory,
  componentUtils,
  componentValidation,
  COMPONENT_CONSTANTS,
};
