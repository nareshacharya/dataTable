/**
 * Modal Component
 * 
 * A Modal component for dialogs, confirmations, and overlay content with
 * proper accessibility and keyboard navigation.
 */

import React, { useEffect, useRef, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/classNames';

// Modal sizes
export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

// Modal variants
export type ModalVariant = 'default' | 'centered' | 'bottom' | 'top' | 'left' | 'right';

// Modal props interface
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: ModalSize;
  variant?: ModalVariant;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  showHeader?: boolean;
  showFooter?: boolean;
  footer?: ReactNode;
  className?: string;
  overlayClassName?: string;
  contentClassName?: string;
  headerClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
  closeButtonClassName?: string;
  preventScroll?: boolean;
  focusTrap?: boolean;
  initialFocus?: string;
  ariaLabel?: string;
  ariaDescribedBy?: string;
}

// Modal component
export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  variant = 'centered',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  showCloseButton = true,
  showHeader = true,
  showFooter = false,
  footer,
  className,
  overlayClassName,
  contentClassName,
  headerClassName,
  bodyClassName,
  footerClassName,
  closeButtonClassName,
  preventScroll = true,
  focusTrap = true,
  initialFocus,
  ariaLabel,
  ariaDescribedBy,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Handle escape key
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeOnEscape, onClose]);

  // Handle focus trap
  useEffect(() => {
    if (!isOpen || !focusTrap || !modalRef.current) return;

    const modal = modalRef.current;
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTabKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;

      if (event.shiftKey) {
        if (document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    modal.addEventListener('keydown', handleTabKey);
    return () => modal.removeEventListener('keydown', handleTabKey);
  }, [isOpen, focusTrap]);

  // Handle initial focus
  useEffect(() => {
    if (!isOpen || !modalRef.current) return;

    if (initialFocus) {
      const element = modalRef.current.querySelector(`#${initialFocus}`) as HTMLElement;
      element?.focus();
    } else {
      const firstFocusable = modalRef.current.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      ) as HTMLElement;
      firstFocusable?.focus();
    }
  }, [isOpen, initialFocus]);

  // Handle body scroll
  useEffect(() => {
    if (!isOpen || !preventScroll) return;

    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isOpen, preventScroll]);

  // Handle overlay click
  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose();
    }
  };

  // Size classes
  const sizeClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-full',
  };

  // Variant classes
  const variantClasses = {
    default: 'items-center justify-center',
    centered: 'items-center justify-center',
    bottom: 'items-end justify-center',
    top: 'items-start justify-center',
    left: 'items-center justify-start',
    right: 'items-center justify-end',
  };

  // Base overlay classes
  const overlayClasses = [
    'fixed',
    'inset-0',
    'z-50',
    'flex',
    'bg-black',
    'bg-opacity-50',
    'transition-opacity',
    'duration-300',
    'ease-in-out',
  ];

  // Base content classes
  const contentClasses = [
    'relative',
    'bg-white',
    'rounded-lg',
    'shadow-xl',
    'transform',
    'transition-all',
    'duration-300',
    'ease-in-out',
    'w-full',
    'max-h-screen',
    'overflow-hidden',
  ];

  // Animation classes based on variant
  const animationClasses = {
    default: isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
    centered: isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
    bottom: isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0',
    top: isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0',
    left: isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0',
    right: isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0',
  };

  // Close button component
  const CloseButton = () => (
    <button
      type="button"
      className={cn(
        'absolute',
        'top-4',
        'right-4',
        'text-gray-400',
        'hover:text-gray-600',
        'focus:outline-none',
        'focus:ring-2',
        'focus:ring-primary-500',
        'rounded-md',
        'p-1',
        closeButtonClassName
      )}
      onClick={onClose}
      aria-label="Close modal"
    >
      <svg
        className="h-6 w-6"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  );

  // Modal content
  const modalContent = (
    <div
      className={cn(
        overlayClasses,
        variantClasses[variant],
        overlayClassName
      )}
      onClick={handleOverlayClick}
    >
      <div
        ref={modalRef}
        className={cn(
          contentClasses,
          sizeClasses[size],
          animationClasses[variant],
          contentClassName
        )}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel || title}
        aria-describedby={ariaDescribedBy}
        tabIndex={-1}
      >
        {/* Header */}
        {showHeader && (
          <div className={cn('px-6 py-4 border-b border-gray-200', headerClassName)}>
            <div className="flex items-center justify-between">
              {title && (
                <h3 className="text-lg font-medium text-gray-900">
                  {title}
                </h3>
              )}
              {showCloseButton && <CloseButton />}
            </div>
          </div>
        )}

        {/* Body */}
        <div className={cn('px-6 py-4', bodyClassName)}>
          {children}
        </div>

        {/* Footer */}
        {showFooter && footer && (
          <div className={cn('px-6 py-4 border-t border-gray-200', footerClassName)}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );

  // Don't render if not open
  if (!isOpen) return null;

  // Render modal using portal
  return createPortal(modalContent, document.body);
};

// Confirmation modal component
export interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'danger' | 'warning';
  size?: ModalSize;
  className?: string;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
  size = 'sm',
  className,
}) => {
  const confirmButtonVariant = variant === 'danger' ? 'error' : variant === 'warning' ? 'warning' : 'primary';

  const footer = (
    <div className="flex justify-end space-x-3">
      <button
        type="button"
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
        onClick={onClose}
      >
        {cancelText}
      </button>
      <button
        type="button"
        className={cn(
          'px-4 py-2 text-sm font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2',
          variant === 'danger' && 'bg-error-600 hover:bg-error-700 focus:ring-error-500',
          variant === 'warning' && 'bg-warning-600 hover:bg-warning-700 focus:ring-warning-500',
          variant === 'default' && 'bg-primary-600 hover:bg-primary-700 focus:ring-primary-500'
        )}
        onClick={onConfirm}
      >
        {confirmText}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size={size}
      showFooter={true}
      footer={footer}
      className={className}
    >
      <p className="text-gray-600">{message}</p>
    </Modal>
  );
};

// Alert modal component
export interface AlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  buttonText?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  size?: ModalSize;
  className?: string;
}

export const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  buttonText = 'OK',
  variant = 'info',
  size = 'sm',
  className,
}) => {
  const iconColor = {
    info: 'text-primary-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600',
  };

  const icon = {
    info: (
      <svg className={cn('h-6 w-6', iconColor[variant])} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    success: (
      <svg className={cn('h-6 w-6', iconColor[variant])} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    warning: (
      <svg className={cn('h-6 w-6', iconColor[variant])} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
      </svg>
    ),
    error: (
      <svg className={cn('h-6 w-6', iconColor[variant])} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  const footer = (
    <div className="flex justify-end">
      <button
        type="button"
        className={cn(
          'px-4 py-2 text-sm font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2',
          variant === 'info' && 'bg-primary-600 hover:bg-primary-700 focus:ring-primary-500',
          variant === 'success' && 'bg-success-600 hover:bg-success-700 focus:ring-success-500',
          variant === 'warning' && 'bg-warning-600 hover:bg-warning-700 focus:ring-warning-500',
          variant === 'error' && 'bg-error-600 hover:bg-error-700 focus:ring-error-500'
        )}
        onClick={onClose}
      >
        {buttonText}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size={size}
      showFooter={true}
      footer={footer}
      className={className}
    >
      <div className="flex items-start space-x-3">
        {icon[variant]}
        <p className="text-gray-600">{message}</p>
      </div>
    </Modal>
  );
};

// Modal hook for managing modal state
export const useModal = (initialOpen = false) => {
  const [isOpen, setIsOpen] = React.useState(initialOpen);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);
  const toggle = () => setIsOpen(!isOpen);

  return {
    isOpen,
    open,
    close,
    toggle,
  };
};

// Export types and components
export type { ModalProps, ConfirmationModalProps, AlertModalProps };
export { Modal, ConfirmationModal, AlertModal, useModal };
