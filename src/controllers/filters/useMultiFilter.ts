/**
 * Multi-Dimensional Filter Controller
 * 
 * Manages complex filtering scenarios including category filters, status filters,
 * supplier filters, stock level filters, and custom filter combinations.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { ColumnFiltersState } from '../../models/table';
import { Ingredient, IngredientCategory, SupplierInfo } from '../../models/ingredient';
import { useLocalStorage } from '../useLocalStorage';
import { getFeaturesConfig } from '../../config/features';

// Filter types
export type FilterType = 'category' | 'status' | 'supplier' | 'stock' | 'price' | 'quality' | 'custom';

// Filter operator
export type FilterOperator = 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'starts_with' | 'ends_with' | 'greater_than' | 'less_than' | 'between' | 'in' | 'not_in';

// Individual filter definition
export interface FilterDefinition {
  id: string;
  type: FilterType;
  field: string;
  operator: FilterOperator;
  value: any;
  label: string;
  description?: string;
  enabled: boolean;
}

// Filter group for organizing related filters
export interface FilterGroup {
  id: string;
  name: string;
  description?: string;
  filters: FilterDefinition[];
  enabled: boolean;
  collapsed: boolean;
}

// Multi-filter state
export interface MultiFilterState {
  filters: FilterDefinition[];
  filterGroups: FilterGroup[];
  activeFilters: string[];
  appliedFilters: FilterDefinition[];
  filterPresets: FilterPreset[];
  isFiltering: boolean;
  lastFilterTime: number;
}

// Filter preset for saving/loading filter configurations
export interface FilterPreset {
  id: string;
  name: string;
  description?: string;
  filters: FilterDefinition[];
  createdAt: Date;
  createdBy: string;
  isDefault?: boolean;
}

// Filter result
export interface FilterResult<T = any> {
  item: T;
  matchedFilters: string[];
  score: number;
}

// Default filter definitions for ingredients
const defaultFilterDefinitions: FilterDefinition[] = [
  // Category filters
  {
    id: 'category-filter',
    type: 'category',
    field: 'hierarchy.category',
    operator: 'in',
    value: [],
    label: 'Category',
    description: 'Filter by ingredient categories',
    enabled: true,
  },
  {
    id: 'subcategory-filter',
    type: 'category',
    field: 'hierarchy.subcategory',
    operator: 'in',
    value: [],
    label: 'Subcategory',
    description: 'Filter by ingredient subcategories',
    enabled: true,
  },

  // Status filters
  {
    id: 'status-filter',
    type: 'status',
    field: 'status',
    operator: 'in',
    value: [],
    label: 'Status',
    description: 'Filter by ingredient status',
    enabled: true,
  },

  // Supplier filters
  {
    id: 'supplier-filter',
    type: 'supplier',
    field: 'suppliers.supplierName',
    operator: 'in',
    value: [],
    label: 'Supplier',
    description: 'Filter by suppliers',
    enabled: true,
  },
  {
    id: 'supplier-country-filter',
    type: 'supplier',
    field: 'suppliers.country',
    operator: 'in',
    value: [],
    label: 'Supplier Country',
    description: 'Filter by supplier countries',
    enabled: true,
  },

  // Stock level filters
  {
    id: 'stock-level-filter',
    type: 'stock',
    field: 'commercial.availability',
    operator: 'in',
    value: [],
    label: 'Stock Level',
    description: 'Filter by stock availability',
    enabled: true,
  },
  {
    id: 'low-stock-filter',
    type: 'stock',
    field: 'qualityControl.batchNumber',
    operator: 'not_equals',
    value: null,
    label: 'Low Stock Alert',
    description: 'Show items with low stock',
    enabled: false,
  },

  // Price filters
  {
    id: 'price-range-filter',
    type: 'price',
    field: 'commercial.costPerKg',
    operator: 'between',
    value: { min: null, max: null },
    label: 'Price Range',
    description: 'Filter by price range',
    enabled: true,
  },

  // Quality filters
  {
    id: 'quality-grade-filter',
    type: 'quality',
    field: 'commercial.qualityGrade',
    operator: 'in',
    value: [],
    label: 'Quality Grade',
    description: 'Filter by quality grades',
    enabled: true,
  },
  {
    id: 'purity-filter',
    type: 'quality',
    field: 'commercial.purity',
    operator: 'greater_than',
    value: null,
    label: 'Minimum Purity',
    description: 'Filter by minimum purity percentage',
    enabled: true,
  },
];

// Default filter groups
const defaultFilterGroups: FilterGroup[] = [
  {
    id: 'basic-filters',
    name: 'Basic Filters',
    description: 'Essential filtering options',
    filters: ['category-filter', 'status-filter', 'supplier-filter'],
    enabled: true,
    collapsed: false,
  },
  {
    id: 'advanced-filters',
    name: 'Advanced Filters',
    description: 'Advanced filtering options',
    filters: ['subcategory-filter', 'supplier-country-filter', 'stock-level-filter', 'price-range-filter'],
    enabled: true,
    collapsed: true,
  },
  {
    id: 'quality-filters',
    name: 'Quality Filters',
    description: 'Quality-related filtering options',
    filters: ['quality-grade-filter', 'purity-filter', 'low-stock-filter'],
    enabled: true,
    collapsed: true,
  },
];

export const useMultiFilter = <T = Ingredient>(
  data: T[],
  options: {
    enablePresets?: boolean;
    enableGroups?: boolean;
    autoApply?: boolean;
    debounceMs?: number;
  } = {}
) => {
  const {
    enablePresets = true,
    enableGroups = true,
    autoApply = true,
    debounceMs = 300,
  } = options;

  const featureConfig = getFeaturesConfig();

  // State
  const [filterState, setFilterState] = useState<MultiFilterState>({
    filters: defaultFilterDefinitions,
    filterGroups: defaultFilterGroups,
    activeFilters: [],
    appliedFilters: [],
    filterPresets: [],
    isFiltering: false,
    lastFilterTime: 0,
  });

  // Local storage for filter presets
  const { value: savedPresets, setValue: setSavedPresets } = useLocalStorage<FilterPreset[]>(
    'filter-presets',
    [],
    { version: '1.0.0' }
  );

  // Local storage for active filters
  const { value: savedActiveFilters, setValue: setSavedActiveFilters } = useLocalStorage<string[]>(
    'active-filters',
    [],
    { version: '1.0.0' }
  );

  // Initialize with saved state
  useEffect(() => {
    if (savedPresets.length > 0) {
      setFilterState(prev => ({
        ...prev,
        filterPresets: savedPresets,
      }));
    }
  }, [savedPresets]);

  useEffect(() => {
    if (savedActiveFilters.length > 0) {
      setFilterState(prev => ({
        ...prev,
        activeFilters: savedActiveFilters,
      }));
    }
  }, [savedActiveFilters]);

  // Apply filters to data
  const applyFilters = useCallback(
    (filters: FilterDefinition[], dataToFilter: T[]): FilterResult<T>[] => {
      if (filters.length === 0) {
        return dataToFilter.map(item => ({
          item,
          matchedFilters: [],
          score: 1,
        }));
      }

      const results: FilterResult<T>[] = [];

      for (const item of dataToFilter) {
        const matchedFilters: string[] = [];
        let totalScore = 0;

        for (const filter of filters) {
          if (!filter.enabled) continue;

          const fieldValue = getFieldValue(item, filter.field);
          const matches = evaluateFilter(fieldValue, filter);

          if (matches) {
            matchedFilters.push(filter.id);
            totalScore += 1;
          }
        }

        // Item matches if it satisfies all active filters
        if (matchedFilters.length === filters.filter(f => f.enabled).length) {
          results.push({
            item,
            matchedFilters,
            score: totalScore / filters.length,
          });
        }
      }

      return results;
    },
    []
  );

  // Debounced filter application
  const debouncedApplyFilters = useCallback(
    (filters: FilterDefinition[]) => {
      setFilterState(prev => ({ ...prev, isFiltering: true }));

      const results = applyFilters(filters, data);
      
      setFilterState(prev => ({
        ...prev,
        appliedFilters: filters,
        isFiltering: false,
        lastFilterTime: Date.now(),
      }));

      return results;
    },
    [applyFilters, data]
  );

  // Update filter value
  const updateFilter = useCallback(
    (filterId: string, value: any) => {
      setFilterState(prev => ({
        ...prev,
        filters: prev.filters.map(filter =>
          filter.id === filterId ? { ...filter, value } : filter
        ),
      }));

      if (autoApply) {
        const updatedFilters = filterState.filters.map(filter =>
          filter.id === filterId ? { ...filter, value } : filter
        );
        debouncedApplyFilters(updatedFilters);
      }
    },
    [filterState.filters, autoApply, debouncedApplyFilters]
  );

  // Toggle filter active state
  const toggleFilter = useCallback(
    (filterId: string) => {
      setFilterState(prev => ({
        ...prev,
        filters: prev.filters.map(filter =>
          filter.id === filterId ? { ...filter, enabled: !filter.enabled } : filter
        ),
        activeFilters: prev.activeFilters.includes(filterId)
          ? prev.activeFilters.filter(id => id !== filterId)
          : [...prev.activeFilters, filterId],
      }));

      // Save active filters
      const newActiveFilters = filterState.activeFilters.includes(filterId)
        ? filterState.activeFilters.filter(id => id !== filterId)
        : [...filterState.activeFilters, filterId];
      
      setSavedActiveFilters(newActiveFilters);
    },
    [filterState.activeFilters, setSavedActiveFilters]
  );

  // Apply all active filters
  const applyActiveFilters = useCallback(() => {
    const activeFilterDefinitions = filterState.filters.filter(filter =>
      filterState.activeFilters.includes(filter.id) && filter.enabled
    );
    
    return debouncedApplyFilters(activeFilterDefinitions);
  }, [filterState.filters, filterState.activeFilters, debouncedApplyFilters]);

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    setFilterState(prev => ({
      ...prev,
      filters: prev.filters.map(filter => ({ ...filter, value: getDefaultFilterValue(filter.type) })),
      activeFilters: [],
      appliedFilters: [],
    }));

    setSavedActiveFilters([]);
  }, [setSavedActiveFilters]);

  // Reset filters to default
  const resetFilters = useCallback(() => {
    setFilterState(prev => ({
      ...prev,
      filters: defaultFilterDefinitions,
      activeFilters: [],
      appliedFilters: [],
    }));

    setSavedActiveFilters([]);
  }, [setSavedActiveFilters]);

  // Save filter preset
  const saveFilterPreset = useCallback(
    (name: string, description?: string) => {
      const preset: FilterPreset = {
        id: `preset-${Date.now()}`,
        name,
        description,
        filters: filterState.filters.filter(filter => filter.enabled),
        createdAt: new Date(),
        createdBy: 'current-user', // This would come from user context
      };

      const newPresets = [...savedPresets, preset];
      setSavedPresets(newPresets);
      
      setFilterState(prev => ({
        ...prev,
        filterPresets: newPresets,
      }));

      return preset;
    },
    [filterState.filters, savedPresets, setSavedPresets]
  );

  // Load filter preset
  const loadFilterPreset = useCallback(
    (presetId: string) => {
      const preset = savedPresets.find(p => p.id === presetId);
      if (!preset) return null;

      setFilterState(prev => ({
        ...prev,
        filters: prev.filters.map(filter => {
          const presetFilter = preset.filters.find(pf => pf.id === filter.id);
          return presetFilter ? { ...presetFilter } : filter;
        }),
        activeFilters: preset.filters.map(f => f.id),
      }));

      setSavedActiveFilters(preset.filters.map(f => f.id));

      if (autoApply) {
        debouncedApplyFilters(preset.filters);
      }

      return preset;
    },
    [savedPresets, autoApply, debouncedApplyFilters, setSavedActiveFilters]
  );

  // Delete filter preset
  const deleteFilterPreset = useCallback(
    (presetId: string) => {
      const newPresets = savedPresets.filter(p => p.id !== presetId);
      setSavedPresets(newPresets);
      
      setFilterState(prev => ({
        ...prev,
        filterPresets: newPresets,
      }));
    },
    [savedPresets, setSavedPresets]
  );

  // Get filter options for dropdowns
  const getFilterOptions = useCallback(
    (filterId: string): Array<{ value: any; label: string; count?: number }> => {
      const filter = filterState.filters.find(f => f.id === filterId);
      if (!filter) return [];

      const options = new Map<any, { label: string; count: number }>();

      for (const item of data) {
        const value = getFieldValue(item, filter.field);
        if (value === null || value === undefined) continue;

        const key = Array.isArray(value) ? value.join(',') : String(value);
        const label = Array.isArray(value) ? value.join(', ') : String(value);

        if (options.has(key)) {
          options.get(key)!.count++;
        } else {
          options.set(key, { label, count: 1 });
        }
      }

      return Array.from(options.entries()).map(([value, { label, count }]) => ({
        value: Array.isArray(filter.value) ? value.split(',') : value,
        label: `${label} (${count})`,
        count,
      }));
    },
    [filterState.filters, data]
  );

  // Get filtered data for TanStack Table
  const getFilteredData = useCallback(() => {
    const activeFilterDefinitions = filterState.filters.filter(filter =>
      filterState.activeFilters.includes(filter.id) && filter.enabled
    );

    if (activeFilterDefinitions.length === 0) {
      return data;
    }

    const results = applyFilters(activeFilterDefinitions, data);
    return results.map(result => result.item);
  }, [data, filterState.filters, filterState.activeFilters, applyFilters]);

  // Get TanStack Table column filters
  const getColumnFilters = useCallback((): ColumnFiltersState[] => {
    return filterState.filters
      .filter(filter => filterState.activeFilters.includes(filter.id) && filter.enabled)
      .map(filter => ({
        id: filter.field,
        value: filter.value,
      }));
  }, [filterState.filters, filterState.activeFilters]);

  // Set TanStack Table column filters
  const setColumnFilters = useCallback(
    (filters: ColumnFiltersState[]) => {
      const updatedFilters = filterState.filters.map(filter => {
        const columnFilter = filters.find(f => f.id === filter.field);
        return columnFilter ? { ...filter, value: columnFilter.value } : filter;
      });

      setFilterState(prev => ({
        ...prev,
        filters: updatedFilters,
      }));
    },
    [filterState.filters]
  );

  return {
    // State
    filters: filterState.filters,
    filterGroups: filterState.filterGroups,
    activeFilters: filterState.activeFilters,
    appliedFilters: filterState.appliedFilters,
    filterPresets: filterState.filterPresets,
    isFiltering: filterState.isFiltering,
    lastFilterTime: filterState.lastFilterTime,

    // Actions
    updateFilter,
    toggleFilter,
    applyActiveFilters,
    clearAllFilters,
    resetFilters,

    // Preset management
    saveFilterPreset,
    loadFilterPreset,
    deleteFilterPreset,

    // Utilities
    getFilterOptions,
    getFilteredData,
    getColumnFilters,
    setColumnFilters,
  };
};

// Evaluate filter condition
function evaluateFilter(value: any, filter: FilterDefinition): boolean {
  if (value === null || value === undefined) {
    return filter.operator === 'not_equals' && filter.value !== null;
  }

  const filterValue = filter.value;
  const stringValue = String(value).toLowerCase();
  const stringFilterValue = String(filterValue).toLowerCase();

  switch (filter.operator) {
    case 'equals':
      return stringValue === stringFilterValue;
    case 'not_equals':
      return stringValue !== stringFilterValue;
    case 'contains':
      return stringValue.includes(stringFilterValue);
    case 'not_contains':
      return !stringValue.includes(stringFilterValue);
    case 'starts_with':
      return stringValue.startsWith(stringFilterValue);
    case 'ends_with':
      return stringValue.endsWith(stringFilterValue);
    case 'greater_than':
      return Number(value) > Number(filterValue);
    case 'less_than':
      return Number(value) < Number(filterValue);
    case 'between':
      if (typeof filterValue === 'object' && filterValue.min !== null && filterValue.max !== null) {
        const numValue = Number(value);
        return numValue >= Number(filterValue.min) && numValue <= Number(filterValue.max);
      }
      return false;
    case 'in':
      if (Array.isArray(filterValue)) {
        return filterValue.includes(value) || filterValue.some(fv => String(fv).toLowerCase() === stringValue);
      }
      return false;
    case 'not_in':
      if (Array.isArray(filterValue)) {
        return !filterValue.includes(value) && !filterValue.some(fv => String(fv).toLowerCase() === stringValue);
      }
      return true;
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
function getDefaultFilterValue(type: FilterType): any {
  switch (type) {
    case 'category':
    case 'status':
    case 'supplier':
    case 'stock':
    case 'quality':
      return [];
    case 'price':
      return { min: null, max: null };
    case 'custom':
      return null;
    default:
      return null;
  }
}

// Export types
export type {
  FilterType,
  FilterOperator,
  FilterDefinition,
  FilterGroup,
  MultiFilterState,
  FilterPreset,
  FilterResult,
};

