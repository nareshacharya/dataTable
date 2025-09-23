import React from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';

interface TableErrorStatesProps {
  error: string;
  onRetry?: () => void;
  onRefresh?: () => void;
  className?: string;
  variant?: 'inline' | 'full' | 'compact';
}

export const TableErrorStates: React.FC<TableErrorStatesProps> = ({
  error,
  onRetry,
  onRefresh,
  className = '',
  variant = 'full',
}) => {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    }
  };

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    }
  };

  const getErrorMessage = (error: string) => {
    // Parse common error types and provide user-friendly messages
    if (error.includes('network') || error.includes('fetch')) {
      return {
        title: 'Connection Error',
        message: 'Unable to connect to the server. Please check your internet connection.',
        icon: 'wifi-off' as const,
      };
    }
    
    if (error.includes('timeout')) {
      return {
        title: 'Request Timeout',
        message: 'The request took too long to complete. Please try again.',
        icon: 'clock' as const,
      };
    }
    
    if (error.includes('unauthorized') || error.includes('401')) {
      return {
        title: 'Authentication Error',
        message: 'Your session has expired. Please log in again.',
        icon: 'lock-closed' as const,
      };
    }
    
    if (error.includes('forbidden') || error.includes('403')) {
      return {
        title: 'Access Denied',
        message: 'You do not have permission to view this data.',
        icon: 'shield-exclamation' as const,
      };
    }
    
    if (error.includes('not found') || error.includes('404')) {
      return {
        title: 'Data Not Found',
        message: 'The requested data could not be found.',
        icon: 'exclamation-triangle' as const,
      };
    }
    
    if (error.includes('server') || error.includes('500')) {
      return {
        title: 'Server Error',
        message: 'Something went wrong on our end. Please try again later.',
        icon: 'server' as const,
      };
    }
    
    // Default error
    return {
      title: 'Error',
      message: error,
      icon: 'exclamation-circle' as const,
    };
  };

  const errorInfo = getErrorMessage(error);

  if (variant === 'inline') {
    return (
      <div className={`flex items-center space-x-2 p-2 bg-red-50 border border-red-200 rounded ${className}`}>
        <Icon name={errorInfo.icon} className="h-4 w-4 text-red-500" />
        <span className="text-sm text-red-700">{errorInfo.message}</span>
        {onRetry && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleRetry}
            className="ml-auto"
          >
            Retry
          </Button>
        )}
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`text-center p-4 ${className}`}>
        <Icon name={errorInfo.icon} className="h-6 w-6 text-red-500 mx-auto mb-2" />
        <p className="text-sm text-red-600 mb-2">{errorInfo.message}</p>
        {onRetry && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleRetry}
          >
            Retry
          </Button>
        )}
      </div>
    );
  }

  // Full variant (default)
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}>
      <div className="text-center">
        <Icon name={errorInfo.icon} className="h-12 w-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">{errorInfo.title}</h3>
        <p className="text-sm text-gray-500 mb-6 max-w-md">{errorInfo.message}</p>
        
        <div className="flex space-x-3 justify-center">
          {onRetry && (
            <Button
              variant="primary"
              onClick={handleRetry}
            >
              <Icon name="arrow-path" className="h-4 w-4 mr-2" />
              Try Again
            </Button>
          )}
          
          {onRefresh && (
            <Button
              variant="outline"
              onClick={handleRefresh}
            >
              <Icon name="arrow-clockwise" className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};


