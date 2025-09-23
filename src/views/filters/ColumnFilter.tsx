/**
 * Column Filter Component
 * 
 * Provides individual column filtering with appropriate UI based on column
 * data type (text input, number range, date picker, dropdown).
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { cn } from '../../utils/classNames';
import { useColumnFilters } from '../../controllers/filters/useColumnFilters';
import { ColumnFilterType } from '../../controllers/filters/useColumnFilters';

// Column filter props
export interface ColumnFilterProps {
  data: any[];
  columnId: string;
  columnType: ColumnFilterType;
  onFilterChange?: (value: any) => void;
  className?: string;
  placeholder?: string;
  showClearButton?: boolean;
  showApplyButton?: boolean;
  debounceMs?: number;
}

export const ColumnFilter: React.FC<ColumnFilterProps> = ({
  data,
  columnId,
  columnType,
  onFilterChange,
  className,
  placeholder,
  showClearButton = true,
  showApplyButton = false,
  debounceMs = 300,
}) => {
  // State
  const [localValue, setLocalValue] = useState<any>(null);
  const [isDirty, setIsDirty] = useState(false);

  // Column filters hook
  const columnFilters = useColumnFilters(data, [], {
    enableDebouncing: true,
    debounceMs,
  });

  // Get current filter state
  const filterState = columnFilters.getFilterState(columnId);
  const filterConfig = columnFilters.getFilterConfig(columnId);

  // Initialize local value
  useEffect(() => {
    if (filterState) {
      setLocalValue(filterState.value);
      setIsDirty(false);
    } else {
      setLocalValue(getDefaultValue(columnType));
      setIsDirty(false);
    }
  }, [filterState, columnType]);

  // Handle value change
  const handleValueChange = useCallback(
    (value: any) => {
      setLocalValue(value);
      setIsDirty(true);
      
      if (!showApplyButton) {
        columnFilters.updateFilter(columnId, value);
        onFilterChange?.(value);
      }
    },
    [columnId, columnFilters, onFilterChange, showApplyButton]
  );

  // Handle apply
  const handleApply = useCallback(() => {
    columnFilters.updateFilter(columnId, localValue);
    onFilterChange?.(localValue);
    setIsDirty(false);
  }, [columnId, localValue, columnFilters, onFilterChange]);

  // Handle clear
  const handleClear = useCallback(() => {
    const defaultValue = getDefaultValue(columnType);
    setLocalValue(defaultValue);
    setIsDirty(false);
    columnFilters.updateFilter(columnId, defaultValue);
    onFilterChange?.(defaultValue);
  }, [columnId, columnType, columnFilters, onFilterChange]);

  // Get default value based on type
  const getDefaultValue = useCallback((type: ColumnFilterType) => {
    switch (type) {
      case 'text':
      case 'select':
        return '';
      case 'number':
      case 'date':
        return null;
      case 'boolean':
        return null;
      case 'multiselect':
        return [];
      case 'range':
        return { min: null, max: null };
      default:
        return null;
    }
  }, []);

  // Render text input
  const renderTextInput = () => (
    <Input
      type="text"
      value={localValue || ''}
      onValueChange={handleValueChange}
      placeholder={placeholder || 'Enter text...'}
      className="w-full"
    />
  );

  // Render number input
  const renderNumberInput = () => (
    <Input
      type="number"
      value={localValue || ''}
      onValueChange={(value) => handleValueChange(value ? Number(value) : null)}
      placeholder={placeholder || 'Enter number...'}
      className="w-full"
    />
  );

  // Render date input
  const renderDateInput = () => (
    <Input
      type="date"
      value={localValue ? new Date(localValue).toISOString().split('T')[0] : ''}
      onValueChange={(value) => handleValueChange(value ? new Date(value) : null)}
      placeholder={placeholder || 'Select date...'}
      className="w-full"
    />
  );

  // Render boolean select
  const renderBooleanSelect = () => (
    <select
      value={localValue === null ? '' : localValue ? 'true' : 'false'}
      onChange={(e) => {
        const value = e.target.value === '' ? null : e.target.value === 'true';
        handleValueChange(value);
      }}
      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    >
      <option value="">All</option>
      <option value="true">Yes</option>
      <option value="false">No</option>
    </select>
  );

  // Render range inputs
  const renderRangeInputs = () => (
    <div className="flex items-center space-x-2">
      <Input
        type="number"
        value={localValue?.min || ''}
        onValueChange={(value) => 
          handleValueChange({
            ...localValue,
            min: value ? Number(value) : null,
          })
        }
        placeholder="Min"
        className="flex-1"
      />
      <span className="text-gray-500">to</span>
      <Input
        type="number"
        value={localValue?.max || ''}
        onValueChange={(value) => 
          handleValueChange({
            ...localValue,
            max: value ? Number(value) : null,
          })
        }
        placeholder="Max"
        className="flex-1"
      />
    </div>
  );

  // Render select dropdown
  const renderSelectInput = () => {
    const options = columnFilters.generateFilterOptions(columnId);
    
    return (
      <select
        value={localValue || ''}
        onChange={(e) => handleValueChange(e.target.value || null)}
        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  };

  // Render multiselect
  const renderMultiselectInput = () => {
    const options = columnFilters.generateFilterOptions(columnId);
    const selectedValues = Array.isArray(localValue) ? localValue : [];
    
    return (
      <div className="space-y-2">
        <div className="max-h-32 overflow-y-auto border border-gray-200 rounded-md p-2">
          {options.map((option) => (
            <label key={option.value} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedValues.includes(option.value)}
                onChange={(e) => {
                  const newValue = e.target.checked
                    ? [...selectedValues, option.value]
                    : selectedValues.filter(v => v !== option.value);
                  handleValueChange(newValue);
                }}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm">{option.label}</span>
            </label>
          ))}
        </div>
        {selectedValues.length > 0 && (
          <div className="text-xs text-gray-500">
            {selectedValues.length} selected
          </div>
        )}
      </div>
    );
  };

  // Render filter based on type
  const renderFilter = () => {
    switch (columnType) {
      case 'text':
        return renderTextInput();
      case 'number':
        return renderNumberInput();
      case 'date':
        return renderDateInput();
      case 'boolean':
        return renderBooleanSelect();
      case 'select':
        return renderSelectInput();
      case 'multiselect':
        return renderMultiselectInput();
      case 'range':
        return renderRangeInputs();
      default:
        return renderTextInput();
    }
  };

  return (
    <div className={cn('space-y-2', className)}>
      {/* Filter Input */}
      {renderFilter()}

      {/* Actions */}
      {(showClearButton || showApplyButton) && (
        <div className="flex items-center justify-between">
          {showClearButton && (
            <Button
              variant="ghost"
              size="xs"
              onClick={handleClear}
              disabled={!localValue && localValue !== 0}
              className="text-xs"
            >
              <Icon name="x" size="xs" className="mr-1" />
              Clear
            </Button>
          )}
          
          {showApplyButton && (
            <Button
              variant="primary"
              size="xs"
              onClick={handleApply}
              disabled={!isDirty}
              className="text-xs"
            >
              Apply
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

// Column filter badge component
export interface ColumnFilterBadgeProps {
  columnId: string;
  value: any;
  onRemove?: () => void;
  className?: string;
}

export const ColumnFilterBadge: React.FC<ColumnFilterBadgeProps> = ({
  columnId,
  value,
  onRemove,
  className,
}) => {
  const formatValue = (val: any) => {
    if (val === null || val === undefined || val === '') {
      return 'All';
    }
    
    if (Array.isArray(val)) {
      return val.length === 0 ? 'All' : `${val.length} selected`;
    }
    
    if (typeof val === 'object' && val.min !== undefined && val.max !== undefined) {
      const min = val.min !== null ? val.min : '∞';
      const max = val.max !== null ? val.max : '∞';
      return `${min} - ${max}`;
    }
    
    if (typeof val === 'boolean') {
      return val ? 'Yes' : 'No';
    }
    
    return String(val);
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800',
        className
      )}
    >
      <span className="mr-1">{columnId}:</span>
      <span>{formatValue(value)}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-1 h-3 w-3 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-500"
          aria-label={`Remove ${columnId} filter`}
        >
          <Icon name="x" size="xs" />
        </button>
      )}
    </span>
  );
};

// Export types
export type { ColumnFilterProps, ColumnFilterBadgeProps };

