import React from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';

interface TableEmptyStatesProps {
  onRefresh?: () => void;
  hasFilters?: boolean;
  onClearFilters?: () => void;
  className?: string;
  variant?: 'no-data' | 'no-results' | 'no-permission';
  title?: string;
  description?: string;
  actionLabel?: string;
}

export const TableEmptyStates: React.FC<TableEmptyStatesProps> = ({
  onRefresh,
  hasFilters = false,
  onClearFilters,
  className = '',
  variant = 'no-data',
  title,
  description,
  actionLabel,
}) => {
  const getEmptyStateConfig = () => {
    switch (variant) {
      case 'no-results':
        return {
          icon: 'magnifying-glass' as const,
          title: title || 'No Results Found',
          description: description || 'No data matches your current search or filter criteria.',
          actionLabel: actionLabel || 'Clear Filters',
          action: onClearFilters,
        };
      
      case 'no-permission':
        return {
          icon: 'shield-exclamation' as const,
          title: title || 'Access Restricted',
          description: description || 'You do not have permission to view this data.',
          actionLabel: actionLabel || 'Request Access',
          action: undefined,
        };
      
      case 'no-data':
      default:
        return {
          icon: 'inbox' as const,
          title: title || 'No Data Available',
          description: description || 'There is no data to display at this time.',
          actionLabel: actionLabel || 'Refresh Data',
          action: onRefresh,
        };
    }
  };

  const config = getEmptyStateConfig();

  const handleAction = () => {
    if (config.action) {
      config.action();
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}>
      <div className="text-center">
        <Icon name={config.icon} className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">{config.title}</h3>
        <p className="text-sm text-gray-500 mb-6 max-w-md">{config.description}</p>
        
        <div className="flex space-x-3 justify-center">
          {config.action && (
            <Button
              variant="primary"
              onClick={handleAction}
            >
              <Icon name="arrow-clockwise" className="h-4 w-4 mr-2" />
              {config.actionLabel}
            </Button>
          )}
          
          {hasFilters && onClearFilters && (
            <Button
              variant="outline"
              onClick={onClearFilters}
            >
              <Icon name="funnel" className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          )}
          
          {onRefresh && variant !== 'no-data' && (
            <Button
              variant="outline"
              onClick={onRefresh}
            >
              <Icon name="arrow-path" className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};


