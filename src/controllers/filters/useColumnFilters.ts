/**
 * Column Filter Controller
 * 
 * Manages individual column filtering with support for different data types
 * (text, number, date, boolean) and provides appropriate filter UI components.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { ColumnFiltersState, TableColumnType } from '../../models/table';
import { Ingredient } from '../../models/ingredient';
import { useLocalStorage } from '../useLocalStorage';

// Column filter types
export type ColumnFilterType = 'text' | 'number' | 'date' | 'boolean' | 'select' | 'multiselect' | 'range';

// Column filter configuration
export interface ColumnFilterConfig {
  columnId: string;
  type: ColumnFilterType;
  field: string;
  label: string;
  placeholder?: string;
  options?: Array<{ value: any; label: string; count?: number }>;
  min?: number;
  max?: number;
  step?: number;
  dateFormat?: string;
  enableClear?: boolean;
  enableReset?: boolean;
  debounceMs?: number;
}

// Column filter state
export interface ColumnFilterState {
  columnId: string;
  value: any;
  isActive: boolean;
  lastUpdated: number;
}

// Column filter result
export interface ColumnFilterResult<T = any> {
  item: T;
  matches: boolean;
  score: number;
}

// Default column filter configurations
const defaultColumnFilters: ColumnFilterConfig[] = [
  // Text filters
  {
    columnId: 'name',
    type: 'text',
    field: 'name',
    label: 'Name',
    placeholder: 'Search by name...',
    enableClear: true,
    debounceMs: 300,
  },
  {
    columnId: 'description',
    type: 'text',
    field: 'description',
    label: 'Description',
    placeholder: 'Search by description...',
    enableClear: true,
    debounceMs: 300,
  },

  // Select filters
  {
    columnId: 'category',
    type: 'select',
    field: 'hierarchy.category',
    label: 'Category',
    placeholder: 'Select category...',
    enableClear: true,
  },
  {
    columnId: 'status',
    type: 'select',
    field: 'status',
    label: 'Status',
    placeholder: 'Select status...',
    enableClear: true,
  },

  // Multiselect filters
  {
    columnId: 'suppliers',
    type: 'multiselect',
    field: 'suppliers.supplierName',
    label: 'Suppliers',
    placeholder: 'Select suppliers...',
    enableClear: true,
  },
  {
    columnId: 'applications',
    type: 'multiselect',
    field: 'usage.applications',
    label: 'Applications',
    placeholder: 'Select applications...',
    enableClear: true,
  },

  // Number filters
  {
    columnId: 'price',
    type: 'number',
    field: 'commercial.costPerKg',
    label: 'Price',
    placeholder: 'Enter price...',
    min: 0,
    step: 0.01,
    enableClear: true,
  },
  {
    columnId: 'purity',
    type: 'number',
    field: 'commercial.purity',
    label: 'Purity',
    placeholder: 'Enter purity %...',
    min: 0,
    max: 100,
    step: 0.1,
    enableClear: true,
  },

  // Range filters
  {
    columnId: 'price-range',
    type: 'range',
    field: 'commercial.costPerKg',
    label: 'Price Range',
    min: 0,
    max: 1000,
    step: 0.01,
    enableClear: true,
  },

  // Date filters
  {
    columnId: 'lastUpdated',
    type: 'date',
    field: 'updatedAt',
    label: 'Last Updated',
    dateFormat: 'YYYY-MM-DD',
    enableClear: true,
  },

  // Boolean filters
  {
    columnId: 'isActive',
    type: 'boolean',
    field: 'status',
    label: 'Active Status',
    enableClear: true,
  },
];

export const useColumnFilters = <T = Ingredient>(
  data: T[],
  columns: Array<{ id: string; accessorKey?: string; meta?: { type?: TableColumnType } }>,
  options: {
    enableAutoOptions?: boolean;
    enableDebouncing?: boolean;
    debounceMs?: number;
  } = {}
) => {
  const {
    enableAutoOptions = true,
    enableDebouncing = true,
    debounceMs = 300,
  } = options;

  // State
  const [columnFilters, setColumnFilters] = useState<ColumnFilterState[]>([]);
  const [filterConfigs, setFilterConfigs] = useState<ColumnFilterConfig[]>(defaultColumnFilters);

  // Local storage for column filter states
  const { value: savedColumnFilters, setValue: setSavedColumnFilters } = useLocalStorage<ColumnFilterState[]>(
    'column-filters',
    [],
    { version: '1.0.0' }
  );

  // Initialize column filters
  useEffect(() => {
    if (savedColumnFilters.length > 0) {
      setColumnFilters(savedColumnFilters);
    } else {
      // Initialize with default configurations
      const initialFilters = filterConfigs.map(config => ({
        columnId: config.columnId,
        value: getDefaultFilterValue(config.type),
        isActive: false,
        lastUpdated: Date.now(),
      }));
      setColumnFilters(initialFilters);
    }
  }, [filterConfigs, savedColumnFilters]);

  // Generate filter options automatically
  const generateFilterOptions = useCallback(
    (columnId: string): Array<{ value: any; label: string; count: number }> => {
      const config = filterConfigs.find(c => c.columnId === columnId);
      if (!config || !enableAutoOptions) return [];

      const options = new Map<any, { label: string; count: number }>();

      for (const item of data) {
        const value = getFieldValue(item, config.field);
        if (value === null || value === undefined) continue;

        let key: any;
        let label: string;

        if (Array.isArray(value)) {
          key = value.join(',');
          label = value.join(', ');
        } else if (typeof value === 'boolean') {
          key = value;
          label = value ? 'Yes' : 'No';
        } else if (value instanceof Date) {
          key = value.toISOString().split('T')[0];
          label = value.toLocaleDateString();
        } else {
          key = value;
          label = String(value);
        }

        if (options.has(key)) {
          options.get(key)!.count++;
        } else {
          options.set(key, { label, count: 1 });
        }
      }

      return Array.from(options.entries())
        .map(([value, { label, count }]) => ({
          value: Array.isArray(config.options) ? value : value,
          label: `${label} (${count})`,
          count,
        }))
        .sort((a, b) => b.count - a.count);
    },
    [data, filterConfigs, enableAutoOptions]
  );

  // Update filter value
  const updateFilter = useCallback(
    (columnId: string, value: any) => {
      setColumnFilters(prev => {
        const updated = prev.map(filter =>
          filter.columnId === columnId
            ? {
                ...filter,
                value,
                isActive: value !== null && value !== undefined && value !== '',
                lastUpdated: Date.now(),
              }
            : filter
        );

        // Save to local storage
        setSavedColumnFilters(updated);
        return updated;
      });
    },
    [setSavedColumnFilters]
  );

  // Clear filter
  const clearFilter = useCallback(
    (columnId: string) => {
      const config = filterConfigs.find(c => c.columnId === columnId);
      if (!config) return;

      updateFilter(columnId, getDefaultFilterValue(config.type));
    },
    [filterConfigs, updateFilter]
  );

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    const cleared = columnFilters.map(filter => ({
      ...filter,
      value: getDefaultFilterValue(
        filterConfigs.find(c => c.columnId === filter.columnId)?.type || 'text'
      ),
      isActive: false,
      lastUpdated: Date.now(),
    }));

    setColumnFilters(cleared);
    setSavedColumnFilters(cleared);
  }, [columnFilters, filterConfigs, setSavedColumnFilters]);

  // Toggle filter active state
  const toggleFilter = useCallback(
    (columnId: string) => {
      setColumnFilters(prev => {
        const updated = prev.map(filter =>
          filter.columnId === columnId
            ? { ...filter, isActive: !filter.isActive, lastUpdated: Date.now() }
            : filter
        );

        setSavedColumnFilters(updated);
        return updated;
      });
    },
    [setSavedColumnFilters]
  );

  // Apply filters to data
  const applyFilters = useCallback(
    (dataToFilter: T[]): ColumnFilterResult<T>[] => {
      const activeFilters = columnFilters.filter(filter => filter.isActive);
      
      if (activeFilters.length === 0) {
        return dataToFilter.map(item => ({
          item,
          matches: true,
          score: 1,
        }));
      }

      const results: ColumnFilterResult<T>[] = [];

      for (const item of dataToFilter) {
        let matches = true;
        let score = 0;

        for (const filter of activeFilters) {
          const config = filterConfigs.find(c => c.columnId === filter.columnId);
          if (!config) continue;

          const fieldValue = getFieldValue(item, config.field);
          const filterMatches = evaluateColumnFilter(fieldValue, filter.value, config.type);

          if (!filterMatches) {
            matches = false;
            break;
          }

          score += 1;
        }

        if (matches) {
          results.push({
            item,
            matches,
            score: score / activeFilters.length,
          });
        }
      }

      return results;
    },
    [columnFilters, filterConfigs]
  );

  // Get filtered data
  const getFilteredData = useCallback(() => {
    const results = applyFilters(data);
    return results.map(result => result.item);
  }, [data, applyFilters]);

  // Get TanStack Table column filters
  const getTanStackColumnFilters = useCallback((): ColumnFiltersState[] => {
    return columnFilters
      .filter(filter => filter.isActive)
      .map(filter => ({
        id: filter.columnId,
        value: filter.value,
      }));
  }, [columnFilters]);

  // Set TanStack Table column filters
  const setTanStackColumnFilters = useCallback(
    (filters: ColumnFiltersState[]) => {
      const updated = columnFilters.map(filter => {
        const tanStackFilter = filters.find(f => f.id === filter.columnId);
        return tanStackFilter
          ? {
              ...filter,
              value: tanStackFilter.value,
              isActive: tanStackFilter.value !== null && tanStackFilter.value !== undefined,
              lastUpdated: Date.now(),
            }
          : filter;
      });

      setColumnFilters(updated);
      setSavedColumnFilters(updated);
    },
    [columnFilters, setSavedColumnFilters]
  );

  // Get filter configuration for a column
  const getFilterConfig = useCallback(
    (columnId: string): ColumnFilterConfig | undefined => {
      return filterConfigs.find(config => config.columnId === columnId);
    },
    [filterConfigs]
  );

  // Get filter state for a column
  const getFilterState = useCallback(
    (columnId: string): ColumnFilterState | undefined => {
      return columnFilters.find(filter => filter.columnId === columnId);
    },
    [columnFilters]
  );

  // Get active filters count
  const getActiveFiltersCount = useCallback(() => {
    return columnFilters.filter(filter => filter.isActive).length;
  }, [columnFilters]);

  // Check if any filters are active
  const hasActiveFilters = useCallback(() => {
    return getActiveFiltersCount() > 0;
  }, [getActiveFiltersCount]);

  // Get filter summary
  const getFilterSummary = useCallback(() => {
    const activeFilters = columnFilters.filter(filter => filter.isActive);
    return activeFilters.map(filter => {
      const config = filterConfigs.find(c => c.columnId === filter.columnId);
      return {
        columnId: filter.columnId,
        label: config?.label || filter.columnId,
        value: filter.value,
        type: config?.type || 'text',
      };
    });
  }, [columnFilters, filterConfigs]);

  return {
    // State
    columnFilters,
    filterConfigs,

    // Actions
    updateFilter,
    clearFilter,
    clearAllFilters,
    toggleFilter,

    // Data operations
    applyFilters,
    getFilteredData,

    // TanStack Table integration
    getTanStackColumnFilters,
    setTanStackColumnFilters,

    // Utilities
    generateFilterOptions,
    getFilterConfig,
    getFilterState,
    getActiveFiltersCount,
    hasActiveFilters,
    getFilterSummary,
  };
};

// Evaluate column filter condition
function evaluateColumnFilter(value: any, filterValue: any, type: ColumnFilterType): boolean {
  if (value === null || value === undefined) {
    return filterValue === null || filterValue === undefined || filterValue === '';
  }

  switch (type) {
    case 'text':
      return String(value).toLowerCase().includes(String(filterValue).toLowerCase());

    case 'number':
      return Number(value) === Number(filterValue);

    case 'date':
      if (value instanceof Date && filterValue instanceof Date) {
        return value.toDateString() === filterValue.toDateString();
      }
      if (typeof filterValue === 'string') {
        return new Date(value).toISOString().split('T')[0] === filterValue;
      }
      return false;

    case 'boolean':
      return Boolean(value) === Boolean(filterValue);

    case 'select':
      return String(value) === String(filterValue);

    case 'multiselect':
      if (Array.isArray(filterValue)) {
        if (Array.isArray(value)) {
          return value.some(v => filterValue.includes(v));
        }
        return filterValue.includes(value);
      }
      return false;

    case 'range':
      if (typeof filterValue === 'object' && filterValue.min !== null && filterValue.max !== null) {
        const numValue = Number(value);
        return numValue >= Number(filterValue.min) && numValue <= Number(filterValue.max);
      }
      return false;

    default:
      return false;
  }
}

// Get field value from nested object
function getFieldValue<T>(item: T, fieldPath: string): any {
  const keys = fieldPath.split('.');
  let value: any = item;

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return null;
    }
  }

  return value;
}

// Get default filter value based on type
function getDefaultFilterValue(type: ColumnFilterType): any {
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
}

// Export types
export type {
  ColumnFilterType,
  ColumnFilterConfig,
  ColumnFilterState,
  ColumnFilterResult,
};

