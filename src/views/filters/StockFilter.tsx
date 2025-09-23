/**
 * Stock Filter Component
 * 
 * Provides range filtering for stock levels with visual indicators for
 * low stock, out of stock, and adequate stock levels.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Input } from '../components/Input';
import { cn } from '../../utils/classNames';
import { useMultiFilter } from '../../controllers/filters/useMultiFilter';

// Stock filter props
export interface StockFilterProps {
  data: any[];
  filterId?: string;
  onFilterChange?: (stockLevels: string[]) => void;
  className?: string;
  placeholder?: string;
  showCounts?: boolean;
  showIcons?: boolean;
  collapsed?: boolean;
}

// Stock level configuration
interface StockLevelConfig {
  value: string;
  label: string;
  color: string;
  bgColor: string;
  icon?: string;
  description?: string;
  threshold?: number;
}

// Default stock level configurations
const stockLevelConfigs: StockLevelConfig[] = [
  {
    value: 'readily_available',
    label: 'Readily Available',
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    icon: 'check-circle',
    description: 'Stock levels are adequate',
    threshold: 100,
  },
  {
    value: 'limited',
    label: 'Limited Stock',
    color: 'text-yellow-700',
    bgColor: 'bg-yellow-100',
    icon: 'warning',
    description: 'Stock levels are low',
    threshold: 50,
  },
  {
    value: 'scarce',
    label: 'Scarce',
    color: 'text-orange-700',
    bgColor: 'bg-orange-100',
    icon: 'warning',
    description: 'Very limited stock available',
    threshold: 10,
  },
  {
    value: 'discontinued',
    label: 'Discontinued',
    color: 'text-red-700',
    bgColor: 'bg-red-100',
    icon: 'x-circle',
    description: 'No longer available',
    threshold: 0,
  },
];

export const StockFilter: React.FC<StockFilterProps> = ({
  data,
  filterId = 'stock-level-filter',
  onFilterChange,
  className,
  placeholder = 'Select stock levels...',
  showCounts = true,
  showIcons = true,
  collapsed = false,
}) => {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStockLevels, setSelectedStockLevels] = useState<string[]>([]);

  // Multi-filter hook
  const multiFilter = useMultiFilter(data);

  // Extract unique stock levels from data
  const stockLevels = React.useMemo(() => {
    const stockMap = new Map<string, number>();
    
    data.forEach(item => {
      const availability = item.commercial?.availability || item.availability || 'readily_available';
      stockMap.set(availability, (stockMap.get(availability) || 0) + 1);
    });

    return Array.from(stockMap.entries())
      .map(([level, count]) => {
        const config = stockLevelConfigs.find(s => s.value === level) || {
          value: level,
          label: level.charAt(0).toUpperCase() + level.slice(1).replace('_', ' '),
          color: 'text-gray-700',
          bgColor: 'bg-gray-100',
        };
        return { ...config, count };
      })
      .sort((a, b) => {
        // Sort by threshold (highest first)
        const aThreshold = a.threshold || 0;
        const bThreshold = b.threshold || 0;
        return bThreshold - aThreshold;
      });
  }, [data]);

  // Update selected stock levels when filter changes
  useEffect(() => {
    const filter = multiFilter.filters.find(f => f.id === filterId);
    if (filter && Array.isArray(filter.value)) {
      setSelectedStockLevels(filter.value);
    }
  }, [multiFilter.filters, filterId]);

  // Handle stock level selection
  const handleStockLevelToggle = useCallback(
    (stockLevelValue: string) => {
      const newSelection = selectedStockLevels.includes(stockLevelValue)
        ? selectedStockLevels.filter(level => level !== stockLevelValue)
        : [...selectedStockLevels, stockLevelValue];

      setSelectedStockLevels(newSelection);
      multiFilter.updateFilter(filterId, newSelection);
      onFilterChange?.(newSelection);
    },
    [selectedStockLevels, multiFilter, filterId, onFilterChange]
  );

  // Handle select all
  const handleSelectAll = useCallback(() => {
    const allStockLevels = stockLevels.map(level => level.value);
    setSelectedStockLevels(allStockLevels);
    multiFilter.updateFilter(filterId, allStockLevels);
    onFilterChange?.(allStockLevels);
  }, [stockLevels, multiFilter, filterId, onFilterChange]);

  // Handle clear all
  const handleClearAll = useCallback(() => {
    setSelectedStockLevels([]);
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
    if (selectedStockLevels.length === 0) {
      return placeholder;
    }
    
    if (selectedStockLevels.length === 1) {
      const level = stockLevels.find(s => s.value === selectedStockLevels[0]);
      return level?.label || selectedStockLevels[0];
    }
    
    return `${selectedStockLevels.length} stock levels selected`;
  }, [selectedStockLevels, placeholder, stockLevels]);

  // Get stock level config
  const getStockLevelConfig = useCallback((levelValue: string) => {
    return stockLevelConfigs.find(s => s.value === levelValue) || {
      value: levelValue,
      label: levelValue.charAt(0).toUpperCase() + levelValue.slice(1).replace('_', ' '),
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
          selectedStockLevels.length > 0 && 'border-blue-500 text-blue-700 bg-blue-50'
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
              {selectedStockLevels.length} of {stockLevels.length} selected
            </div>
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="xs"
                onClick={handleSelectAll}
                disabled={stockLevels.length === 0}
                className="text-xs"
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={handleClearAll}
                disabled={selectedStockLevels.length === 0}
                className="text-xs"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Stock Levels List */}
          <div className="max-h-48 overflow-y-auto">
            {stockLevels.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-gray-500">
                No stock levels available
              </div>
            ) : (
              <div className="py-1">
                {stockLevels.map((level) => {
                  const isSelected = selectedStockLevels.includes(level.value);
                  
                  return (
                    <button
                      key={level.value}
                      type="button"
                      className={cn(
                        'w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                        isSelected && 'bg-blue-50 text-blue-700'
                      )}
                      onClick={() => handleStockLevelToggle(level.value)}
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
                            {showIcons && level.icon && (
                              <Icon
                                name={level.icon}
                                size="sm"
                                className={cn('mr-2 flex-shrink-0', level.color)}
                              />
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-medium">{level.label}</div>
                              {level.description && (
                                <div className="text-xs text-gray-500 truncate">
                                  {level.description}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        {showCounts && (
                          <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                            {level.count}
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

// Stock level badge component for displaying selected stock levels
export interface StockLevelBadgeProps {
  stockLevel: string;
  onRemove?: (stockLevel: string) => void;
  className?: string;
  showIcon?: boolean;
}

export const StockLevelBadge: React.FC<StockLevelBadgeProps> = ({
  stockLevel,
  onRemove,
  className,
  showIcon = true,
}) => {
  const config = stockLevelConfigs.find(s => s.value === stockLevel) || {
    value: stockLevel,
    label: stockLevel.charAt(0).toUpperCase() + stockLevel.slice(1).replace('_', ' '),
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
          onClick={() => onRemove(stockLevel)}
          className="ml-1 h-3 w-3 rounded-full hover:bg-black hover:bg-opacity-10 focus:outline-none focus:ring-1 focus:ring-current"
          aria-label={`Remove ${config.label}`}
        >
          <Icon name="x" size="xs" />
        </button>
      )}
    </span>
  );
};

// Stock level indicator component for table cells
export interface StockLevelIndicatorProps {
  stockLevel: string;
  className?: string;
  showLabel?: boolean;
}

export const StockLevelIndicator: React.FC<StockLevelIndicatorProps> = ({
  stockLevel,
  className,
  showLabel = true,
}) => {
  const config = stockLevelConfigs.find(s => s.value === stockLevel) || {
    value: stockLevel,
    label: stockLevel.charAt(0).toUpperCase() + stockLevel.slice(1).replace('_', ' '),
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
export type { StockFilterProps, StockLevelBadgeProps, StockLevelIndicatorProps };

