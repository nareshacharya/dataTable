/**
 * Status Filter Component
 * 
 * Provides filtering options for ingredient status (active, inactive, discontinued,
 * under review) with visual status indicators.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { cn } from '../../utils/classNames';
import { useMultiFilter } from '../../controllers/filters/useMultiFilter';

// Status filter props
export interface StatusFilterProps {
  data: any[];
  filterId?: string;
  onFilterChange?: (statuses: string[]) => void;
  className?: string;
  placeholder?: string;
  showCounts?: boolean;
  showIcons?: boolean;
  collapsed?: boolean;
}

// Status configuration
interface StatusConfig {
  value: string;
  label: string;
  color: string;
  bgColor: string;
  icon?: string;
  description?: string;
}

// Default status configurations
const statusConfigs: StatusConfig[] = [
  {
    value: 'active',
    label: 'Active',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    icon: 'check-circle',
    description: 'Currently available and in use',
  },
  {
    value: 'inactive',
    label: 'Inactive',
    color: 'text-gray-700',
    bgColor: 'bg-gray-100',
    icon: 'clock',
    description: 'Temporarily unavailable',
  },
  {
    value: 'discontinued',
    label: 'Discontinued',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
    icon: 'x-circle',
    description: 'No longer available',
  },
  {
    value: 'under_review',
    label: 'Under Review',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100',
    icon: 'warning',
    description: 'Being evaluated for use',
  },
];

export const StatusFilter: React.FC<StatusFilterProps> = ({
  data,
  filterId = 'status-filter',
  onFilterChange,
  className,
  placeholder = 'Select status...',
  showCounts = true,
  showIcons = true,
  collapsed = false,
}) => {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  // Multi-filter hook
  const multiFilter = useMultiFilter(data);

  // Get filter options
  const filterOptions = multiFilter.getFilterOptions(filterId);

  // Extract unique statuses from data
  const statuses = React.useMemo(() => {
    const statusMap = new Map<string, number>();
    
    data.forEach(item => {
      const status = item.status || 'active'; // Default to active if no status
      statusMap.set(status, (statusMap.get(status) || 0) + 1);
    });

    return Array.from(statusMap.entries())
      .map(([status, count]) => {
        const config = statusConfigs.find(s => s.value === status) || {
          value: status,
          label: status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' '),
          color: 'text-gray-700',
          bgColor: 'bg-gray-100',
        };
        return { ...config, count };
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  }, [data]);

  // Update selected statuses when filter changes
  useEffect(() => {
    const filter = multiFilter.filters.find(f => f.id === filterId);
    if (filter && Array.isArray(filter.value)) {
      setSelectedStatuses(filter.value);
    }
  }, [multiFilter.filters, filterId]);

  // Handle status selection
  const handleStatusToggle = useCallback(
    (statusValue: string) => {
      const newSelection = selectedStatuses.includes(statusValue)
        ? selectedStatuses.filter(status => status !== statusValue)
        : [...selectedStatuses, statusValue];

      setSelectedStatuses(newSelection);
      multiFilter.updateFilter(filterId, newSelection);
      onFilterChange?.(newSelection);
    },
    [selectedStatuses, multiFilter, filterId, onFilterChange]
  );

  // Handle select all
  const handleSelectAll = useCallback(() => {
    const allStatuses = statuses.map(status => status.value);
    setSelectedStatuses(allStatuses);
    multiFilter.updateFilter(filterId, allStatuses);
    onFilterChange?.(allStatuses);
  }, [statuses, multiFilter, filterId, onFilterChange]);

  // Handle clear all
  const handleClearAll = useCallback(() => {
    setSelectedStatuses([]);
    multiFilter.updateFilter(filterId, []);
    onFilterChange?.([]);
  }, [multiFilter, filterId, onFilterChange]);

  // Toggle dropdown
  const toggleDropdown = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  // Close dropdown
  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Get display text
  const getDisplayText = useCallback(() => {
    if (selectedStatuses.length === 0) {
      return placeholder;
    }
    
    if (selectedStatuses.length === 1) {
      const status = statuses.find(s => s.value === selectedStatuses[0]);
      return status?.label || selectedStatuses[0];
    }
    
    return `${selectedStatuses.length} statuses selected`;
  }, [selectedStatuses, placeholder, statuses]);

  // Get status config
  const getStatusConfig = useCallback((statusValue: string) => {
    return statusConfigs.find(s => s.value === statusValue) || {
      value: statusValue,
      label: statusValue.charAt(0).toUpperCase() + statusValue.slice(1).replace('_', ' '),
      color: 'text-gray-700',
      bgColor: 'bg-gray-100',
    };
  }, []);

  return (
    <div className={cn('relative', className)}>
      {/* Filter Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={toggleDropdown}
        className={cn(
          'w-full justify-between',
          selectedStatuses.length > 0 && 'border-blue-500 text-blue-700 bg-blue-50'
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="truncate">{getDisplayText()}</span>
        <Icon
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size="sm"
          className="ml-2 flex-shrink-0"
        />
      </Button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-hidden">
          {/* Actions */}
          <div className="flex items-center justify-between p-2 border-b border-gray-100">
            <div className="text-xs text-gray-500">
              {selectedStatuses.length} of {statuses.length} selected
            </div>
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="xs"
                onClick={handleSelectAll}
                disabled={statuses.length === 0}
                className="text-xs"
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={handleClearAll}
                disabled={selectedStatuses.length === 0}
                className="text-xs"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Status List */}
          <div className="max-h-48 overflow-y-auto">
            {statuses.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-gray-500">
                No statuses available
              </div>
            ) : (
              <div className="py-1">
                {statuses.map((status) => {
                  const isSelected = selectedStatuses.includes(status.value);
                  
                  return (
                    <button
                      key={status.value}
                      type="button"
                      className={cn(
                        'w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                        isSelected && 'bg-blue-50 text-blue-700'
                      )}
                      onClick={() => handleStatusToggle(status.value)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center min-w-0 flex-1">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {}}
                            className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <div className="flex items-center min-w-0 flex-1">
                            {showIcons && status.icon && (
                              <Icon
                                name={status.icon}
                                size="sm"
                                className={cn('mr-2 flex-shrink-0', status.color)}
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-medium">{status.label}</div>
                              {status.description && (
                                <div className="text-xs text-gray-500 truncate">
                                  {status.description}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        {showCounts && (
                          <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                            {status.count}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeDropdown}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

// Status badge component for displaying selected statuses
export interface StatusBadgeProps {
  status: string;
  onRemove?: (status: string) => void;
  className?: string;
  showIcon?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  onRemove,
  className,
  showIcon = true,
}) => {
  const config = statusConfigs.find(s => s.value === status) || {
    value: status,
    label: status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' '),
    color: 'text-gray-700',
    bgColor: 'bg-gray-100',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
        config.bgColor,
        config.color,
        className
      )}
    >
      {showIcon && config.icon && (
        <Icon name={config.icon} size="xs" className="mr-1" />
      )}
      {config.label}
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(status)}
          className="ml-1 h-3 w-3 rounded-full hover:bg-black hover:bg-opacity-10 focus:outline-none focus:ring-1 focus:ring-current"
          aria-label={`Remove ${config.label}`}
        >
          <Icon name="x" size="xs" />
        </button>
      )}
    </span>
  );
};

// Status indicator component for table cells
export interface StatusIndicatorProps {
  status: string;
  className?: string;
  showLabel?: boolean;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  className,
  showLabel = true,
}) => {
  const config = statusConfigs.find(s => s.value === status) || {
    value: status,
    label: status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' '),
    color: 'text-gray-700',
    bgColor: 'bg-gray-100',
  };

  return (
    <div className={cn('flex items-center', className)}>
      <div
        className={cn(
          'h-2 w-2 rounded-full mr-2',
          config.bgColor.replace('bg-', 'bg-').replace('-100', '-500')
        )}
      />
      {showLabel && (
        <span className={cn('text-sm font-medium', config.color)}>
          {config.label}
        </span>
      )}
    </div>
  );
};

// Export types
export type { StatusFilterProps, StatusBadgeProps, StatusIndicatorProps };

