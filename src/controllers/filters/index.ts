/**
 * Filters Controllers Index
 * 
 * Centralized access point for all filter-related controllers and functionality.
 * Exports all filter hooks and provides a unified interface for filtering operations.
 */

// Import all filter controllers
import { useGlobalSearch } from './useGlobalSearch';
import { useMultiFilter } from './useMultiFilter';
import { useColumnFilters } from './useColumnFilters';
import { useSorting } from './useSorting';
import { useFilterState } from './useFilterState';

// Export all filter controllers
export { useGlobalSearch, useMultiFilter, useColumnFilters, useSorting, useFilterState };

// Export all types
export type {
  // Global Search types
  SearchConfig,
  SearchResult,
  SearchHistoryItem,
  GlobalSearchState,
} from './useGlobalSearch';

export type {
  // Multi Filter types
  FilterType,
  FilterOperator,
  FilterDefinition,
  FilterGroup,
  MultiFilterState,
  FilterPreset as MultiFilterPreset,
  FilterResult,
} from './useMultiFilter';

export type {
  // Column Filter types
  ColumnFilterType,
  ColumnFilterConfig,
  ColumnFilterState,
  ColumnFilterResult,
} from './useColumnFilters';

export type {
  // Sorting types
  SortDirection,
  SortType,
  CustomSortFunction,
  SortConfig,
  MultiSortState,
  SortingControllerState,
} from './useSorting';

export type {
  // Filter State types
  FilterStateType,
  FilterStateSnapshot,
  FilterPreset,
  FilterStateManagerOptions,
  CombinedFilterState,
} from './useFilterState';

// Re-export TanStack Table types for convenience
export type {
  ColumnFiltersState,
  SortingState,
} from '../../models/table';

// Filter controller factory function
export const createFilterController = <T = any>(
  data: T[],
  options: {
    enableGlobalSearch?: boolean;
    enableMultiFilter?: boolean;
    enableColumnFilters?: boolean;
    enableSorting?: boolean;
    enableFilterState?: boolean;
  } = {}
) => {
  // This function is deprecated and should not be used in browser environments
  // Use individual hooks directly instead
  console.warn('createFilterController is deprecated. Use individual hooks directly.');
  return {};
};

// Filter utilities
export const filterUtils = {
  // Combine multiple filter results
  combineFilterResults: <T>(results: Array<{ item: T; matches: boolean }[]>): T[] => {
    if (results.length === 0) return [];
    
    const itemMap = new Map<string, T>();
    const matchCount = new Map<string, number>();
    
    results.forEach(result => {
      result.forEach(({ item, matches }) => {
        const key = JSON.stringify(item);
        itemMap.set(key, item);
        
        if (matches) {
          matchCount.set(key, (matchCount.get(key) || 0) + 1);
        }
      });
    });
    
    // Return items that match all filters
    const totalFilters = results.length;
    return Array.from(itemMap.values()).filter(item => {
      const key = JSON.stringify(item);
      return matchCount.get(key) === totalFilters;
    });
  },

  // Get filter statistics
  getFilterStats: (data: any[], filteredData: any[]) => {
    return {
      total: data.length,
      filtered: filteredData.length,
      percentage: data.length > 0 ? (filteredData.length / data.length) * 100 : 0,
      hidden: data.length - filteredData.length,
    };
  },

  // Validate filter configuration
  validateFilterConfig: (config: any): boolean => {
    return (
      config &&
      typeof config === 'object' &&
      'id' in config &&
      'type' in config &&
      'field' in config &&
      'operator' in config
    );
  },

  // Generate filter key
  generateFilterKey: (config: any): string => {
    return `${config.type}-${config.field}-${config.operator}`;
  },

  // Check if filters are active
  hasActiveFilters: (filters: any[]): boolean => {
    return filters.some(filter => 
      filter.isActive && 
      filter.value !== null && 
      filter.value !== undefined && 
      filter.value !== ''
    );
  },

  // Get filter summary text
  getFilterSummaryText: (filters: any[]): string => {
    const activeFilters = filters.filter(filter => 
      filter.isActive && 
      filter.value !== null && 
      filter.value !== undefined && 
      filter.value !== ''
    );

    if (activeFilters.length === 0) {
      return 'No filters applied';
    }

    if (activeFilters.length === 1) {
      return `1 filter applied`;
    }

    return `${activeFilters.length} filters applied`;
  },
};

// Default filter configurations
export const defaultFilterConfigs = {
  // Global search
  globalSearch: {
    debounceMs: 300,
    minSearchLength: 2,
    maxSearchHistory: 10,
    enableHighlighting: true,
    enableFuzzySearch: true,
    caseSensitive: false,
  },

  // Multi-filter
  multiFilter: {
    enablePresets: true,
    enableGroups: true,
    autoApply: true,
    debounceMs: 300,
  },

  // Column filters
  columnFilters: {
    enableAutoOptions: true,
    enableDebouncing: true,
    debounceMs: 300,
  },

  // Sorting
  sorting: {
    enableMultiSort: true,
    maxSorts: 3,
    enableSortHistory: true,
    enableCustomSorting: true,
  },

  // Filter state
  filterState: {
    enableAutoSave: true,
    autoSaveInterval: 30000,
    enablePresets: true,
    enableSnapshots: true,
    maxSnapshots: 10,
    enableSharing: false,
  },
};

// Filter constants
export const FILTER_CONSTANTS = {
  // Filter types
  FILTER_TYPES: {
    CATEGORY: 'category',
    STATUS: 'status',
    SUPPLIER: 'supplier',
    STOCK: 'stock',
    PRICE: 'price',
    QUALITY: 'quality',
    CUSTOM: 'custom',
  },

  // Filter operators
  FILTER_OPERATORS: {
    EQUALS: 'equals',
    NOT_EQUALS: 'not_equals',
    CONTAINS: 'contains',
    NOT_CONTAINS: 'not_contains',
    STARTS_WITH: 'starts_with',
    ENDS_WITH: 'ends_with',
    GREATER_THAN: 'greater_than',
    LESS_THAN: 'less_than',
    BETWEEN: 'between',
    IN: 'in',
    NOT_IN: 'not_in',
  },

  // Sort directions
  SORT_DIRECTIONS: {
    ASC: 'asc',
    DESC: 'desc',
    NONE: 'none',
  },

  // Sort types
  SORT_TYPES: {
    ALPHANUMERIC: 'alphanumeric',
    NUMERIC: 'numeric',
    DATE: 'date',
    BOOLEAN: 'boolean',
    CUSTOM: 'custom',
  },

  // Column filter types
  COLUMN_FILTER_TYPES: {
    TEXT: 'text',
    NUMBER: 'number',
    DATE: 'date',
    BOOLEAN: 'boolean',
    SELECT: 'select',
    MULTISELECT: 'multiselect',
    RANGE: 'range',
  },
};

// Export everything as default for convenience
export default {
  useGlobalSearch,
  useMultiFilter,
  useColumnFilters,
  useSorting,
  useFilterState,
  createFilterController,
  filterUtils,
  defaultFilterConfigs,
  FILTER_CONSTANTS,
};

