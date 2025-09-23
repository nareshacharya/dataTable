/**
 * Advanced Sorting Controller
 * 
 * Provides enhanced sorting capabilities for all column types including
 * custom sorting functions, multi-column sorting, and sort persistence.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { SortingState, TableColumnType } from '../../models/table';
import { Ingredient } from '../../models/ingredient';
import { useLocalStorage } from '../useLocalStorage';
import { formatDate, formatNumber } from '../../utils/formatters';

// Sort direction
export type SortDirection = 'asc' | 'desc' | 'none';

// Sort type
export type SortType = 'alphanumeric' | 'numeric' | 'date' | 'boolean' | 'custom';

// Custom sort function
export type CustomSortFunction<T = any> = (a: T, b: T, columnId: string) => number;

// Sort configuration
export interface SortConfig {
  columnId: string;
  field: string;
  type: SortType;
  label: string;
  customSortFn?: CustomSortFunction;
  enabled: boolean;
  defaultDirection?: SortDirection;
}

// Multi-column sort state
export interface MultiSortState {
  sorts: Array<{
    columnId: string;
    direction: SortDirection;
    priority: number;
  }>;
  maxSorts: number;
  enableMultiSort: boolean;
}

// Sorting state
export interface SortingControllerState {
  currentSort: SortingState | null;
  multiSort: MultiSortState;
  sortHistory: Array<{
    columnId: string;
    direction: SortDirection;
    timestamp: number;
  }>;
  lastSortTime: number;
}

// Default sort configurations
const defaultSortConfigs: SortConfig[] = [
  {
    columnId: 'id',
    field: 'id',
    type: 'alphanumeric',
    label: 'ID',
    enabled: true,
    defaultDirection: 'asc',
  },
  {
    columnId: 'name',
    field: 'name',
    type: 'alphanumeric',
    label: 'Name',
    enabled: true,
    defaultDirection: 'asc',
  },
  {
    columnId: 'category',
    field: 'hierarchy.category',
    type: 'alphanumeric',
    label: 'Category',
    enabled: true,
    defaultDirection: 'asc',
  },
  {
    columnId: 'price',
    field: 'commercial.costPerKg',
    type: 'numeric',
    label: 'Price',
    enabled: true,
    defaultDirection: 'asc',
  },
  {
    columnId: 'status',
    field: 'status',
    type: 'alphanumeric',
    label: 'Status',
    enabled: true,
    defaultDirection: 'asc',
  },
  {
    columnId: 'lastUpdated',
    field: 'updatedAt',
    type: 'date',
    label: 'Last Updated',
    enabled: true,
    defaultDirection: 'desc',
  },
  {
    columnId: 'purity',
    field: 'commercial.purity',
    type: 'numeric',
    label: 'Purity',
    enabled: true,
    defaultDirection: 'desc',
  },
  {
    columnId: 'qualityScore',
    field: 'qualityMetrics.overallScore',
    type: 'numeric',
    label: 'Quality Score',
    enabled: true,
    defaultDirection: 'desc',
  },
];

export const useSorting = <T = Ingredient>(
  data: T[],
  options: {
    enableMultiSort?: boolean;
    maxSorts?: number;
    enableSortHistory?: boolean;
    enableCustomSorting?: boolean;
  } = {}
) => {
  const {
    enableMultiSort = true,
    maxSorts = 3,
    enableSortHistory = true,
    enableCustomSorting = true,
  } = options;

  // State
  const [sortingState, setSortingState] = useState<SortingControllerState>({
    currentSort: null,
    multiSort: {
      sorts: [],
      maxSorts,
      enableMultiSort,
    },
    sortHistory: [],
    lastSortTime: 0,
  });

  const [sortConfigs, setSortConfigs] = useState<SortConfig[]>(defaultSortConfigs);

  // Local storage for sort state
  const { value: savedSortState, setValue: setSavedSortState } = useLocalStorage<SortingControllerState>(
    'sorting-state',
    {
      currentSort: null,
      multiSort: { sorts: [], maxSorts, enableMultiSort },
      sortHistory: [],
      lastSortTime: 0,
    },
    { version: '1.0.0' }
  );

  // Initialize with saved state
  useEffect(() => {
    if (savedSortState) {
      setSortingState(savedSortState);
    }
  }, [savedSortState]);

  // Sort data based on current sort configuration
  const sortData = useCallback(
    (dataToSort: T[]): T[] => {
      if (!sortingState.currentSort && sortingState.multiSort.sorts.length === 0) {
        return dataToSort;
      }

      let sortedData = [...dataToSort];

      // Single column sort
      if (sortingState.currentSort) {
        const config = sortConfigs.find(c => c.columnId === sortingState.currentSort!.id);
        if (config) {
          sortedData = applySort(sortedData, config, sortingState.currentSort.desc ? 'desc' : 'asc');
        }
      }

      // Multi-column sort
      if (sortingState.multiSort.enableMultiSort && sortingState.multiSort.sorts.length > 0) {
        const sortedMultiSorts = [...sortingState.multiSort.sorts].sort((a, b) => a.priority - b.priority);
        
        for (const sort of sortedMultiSorts) {
          const config = sortConfigs.find(c => c.columnId === sort.columnId);
          if (config && sort.direction !== 'none') {
            sortedData = applySort(sortedData, config, sort.direction);
          }
        }
      }

      return sortedData;
    },
    [sortingState, sortConfigs]
  );

  // Apply sort to data
  const applySort = useCallback(
    (dataToSort: T[], config: SortConfig, direction: SortDirection): T[] => {
      if (direction === 'none') return dataToSort;

      return [...dataToSort].sort((a, b) => {
        const aValue = getFieldValue(a, config.field);
        const bValue = getFieldValue(b, config.field);

        let comparison = 0;

        if (config.customSortFn && enableCustomSorting) {
          comparison = config.customSortFn(a, b, config.columnId);
        } else {
          comparison = compareValues(aValue, bValue, config.type);
        }

        return direction === 'desc' ? -comparison : comparison;
      });
    },
    [enableCustomSorting]
  );

  // Set single column sort
  const setSort = useCallback(
    (columnId: string, direction: SortDirection = 'asc') => {
      const config = sortConfigs.find(c => c.columnId === columnId);
      if (!config || !config.enabled) return;

      const newState: SortingControllerState = {
        ...sortingState,
        currentSort: direction === 'none' ? null : { id: columnId, desc: direction === 'desc' },
        multiSort: {
          ...sortingState.multiSort,
          sorts: sortingState.multiSort.enableMultiSort
            ? sortingState.multiSort.sorts.filter(s => s.columnId !== columnId)
            : [],
        },
        sortHistory: enableSortHistory
          ? [
              { columnId, direction, timestamp: Date.now() },
              ...sortingState.sortHistory.slice(0, 9), // Keep last 10 sorts
            ]
          : sortingState.sortHistory,
        lastSortTime: Date.now(),
      };

      setSortingState(newState);
      setSavedSortState(newState);
    },
    [sortingState, sortConfigs, enableSortHistory, setSavedSortState]
  );

  // Add multi-column sort
  const addMultiSort = useCallback(
    (columnId: string, direction: SortDirection = 'asc') => {
      if (!sortingState.multiSort.enableMultiSort) return;

      const config = sortConfigs.find(c => c.columnId === columnId);
      if (!config || !config.enabled) return;

      const existingSortIndex = sortingState.multiSort.sorts.findIndex(s => s.columnId === columnId);
      let newSorts = [...sortingState.multiSort.sorts];

      if (existingSortIndex >= 0) {
        // Update existing sort
        newSorts[existingSortIndex] = {
          ...newSorts[existingSortIndex],
          direction,
        };
      } else {
        // Add new sort
        if (newSorts.length >= sortingState.multiSort.maxSorts) {
          // Remove oldest sort
          newSorts = newSorts.slice(1);
        }
        newSorts.push({
          columnId,
          direction,
          priority: newSorts.length + 1,
        });
      }

      const newState: SortingControllerState = {
        ...sortingState,
        currentSort: null, // Clear single sort when using multi-sort
        multiSort: {
          ...sortingState.multiSort,
          sorts: newSorts,
        },
        sortHistory: enableSortHistory
          ? [
              { columnId, direction, timestamp: Date.now() },
              ...sortingState.sortHistory.slice(0, 9),
            ]
          : sortingState.sortHistory,
        lastSortTime: Date.now(),
      };

      setSortingState(newState);
      setSavedSortState(newState);
    },
    [sortingState, sortConfigs, enableSortHistory, setSavedSortState]
  );

  // Remove multi-column sort
  const removeMultiSort = useCallback(
    (columnId: string) => {
      const newSorts = sortingState.multiSort.sorts.filter(s => s.columnId !== columnId);
      
      const newState: SortingControllerState = {
        ...sortingState,
        multiSort: {
          ...sortingState.multiSort,
          sorts: newSorts,
        },
        lastSortTime: Date.now(),
      };

      setSortingState(newState);
      setSavedSortState(newState);
    },
    [sortingState, setSavedSortState]
  );

  // Clear all sorts
  const clearSorts = useCallback(() => {
    const newState: SortingControllerState = {
      ...sortingState,
      currentSort: null,
      multiSort: {
        ...sortingState.multiSort,
        sorts: [],
      },
      lastSortTime: Date.now(),
    };

    setSortingState(newState);
    setSavedSortState(newState);
  }, [sortingState, setSavedSortState]);

  // Toggle sort direction
  const toggleSort = useCallback(
    (columnId: string) => {
      const config = sortConfigs.find(c => c.columnId === columnId);
      if (!config || !config.enabled) return;

      const currentDirection = getCurrentSortDirection(columnId);
      let newDirection: SortDirection;

      switch (currentDirection) {
        case 'none':
          newDirection = config.defaultDirection || 'asc';
          break;
        case 'asc':
          newDirection = 'desc';
          break;
        case 'desc':
          newDirection = 'none';
          break;
        default:
          newDirection = 'asc';
      }

      if (sortingState.multiSort.enableMultiSort) {
        addMultiSort(columnId, newDirection);
      } else {
        setSort(columnId, newDirection);
      }
    },
    [sortConfigs, sortingState.multiSort.enableMultiSort, addMultiSort, setSort]
  );

  // Get current sort direction for a column
  const getCurrentSortDirection = useCallback(
    (columnId: string): SortDirection => {
      if (sortingState.currentSort && sortingState.currentSort.id === columnId) {
        return sortingState.currentSort.desc ? 'desc' : 'asc';
      }

      const multiSort = sortingState.multiSort.sorts.find(s => s.columnId === columnId);
      return multiSort ? multiSort.direction : 'none';
    },
    [sortingState]
  );

  // Get sorted data
  const getSortedData = useCallback(() => {
    return sortData(data);
  }, [data, sortData]);

  // Get TanStack Table sorting state
  const getTanStackSorting = useCallback((): SortingState[] => {
    if (sortingState.currentSort) {
      return [sortingState.currentSort];
    }

    return sortingState.multiSort.sorts
      .filter(s => s.direction !== 'none')
      .map(s => ({
        id: s.columnId,
        desc: s.direction === 'desc',
      }));
  }, [sortingState]);

  // Set TanStack Table sorting state
  const setTanStackSorting = useCallback(
    (sorting: SortingState[]) => {
      if (sorting.length === 0) {
        clearSorts();
        return;
      }

      if (sorting.length === 1) {
        setSort(sorting[0].id, sorting[0].desc ? 'desc' : 'asc');
      } else if (sortingState.multiSort.enableMultiSort) {
        // Clear current sorts
        const newState: SortingControllerState = {
          ...sortingState,
          currentSort: null,
          multiSort: {
            ...sortingState.multiSort,
            sorts: sorting.map((s, index) => ({
              columnId: s.id,
              direction: s.desc ? 'desc' : 'asc',
              priority: index + 1,
            })),
          },
          lastSortTime: Date.now(),
        };

        setSortingState(newState);
        setSavedSortState(newState);
      }
    },
    [sortingState, clearSorts, setSort, setSavedSortState]
  );

  // Get sort configuration for a column
  const getSortConfig = useCallback(
    (columnId: string): SortConfig | undefined => {
      return sortConfigs.find(config => config.columnId === columnId);
    },
    [sortConfigs]
  );

  // Add custom sort configuration
  const addCustomSortConfig = useCallback(
    (config: SortConfig) => {
      setSortConfigs(prev => {
        const existing = prev.find(c => c.columnId === config.columnId);
        if (existing) {
          return prev.map(c => (c.columnId === config.columnId ? config : c));
        }
        return [...prev, config];
      });
    },
    []
  );

  // Get sort summary
  const getSortSummary = useCallback(() => {
    const summary = [];

    if (sortingState.currentSort) {
      const config = sortConfigs.find(c => c.columnId === sortingState.currentSort!.id);
      summary.push({
        columnId: sortingState.currentSort.id,
        label: config?.label || sortingState.currentSort.id,
        direction: sortingState.currentSort.desc ? 'desc' : 'asc',
        priority: 1,
      });
    }

    if (sortingState.multiSort.enableMultiSort) {
      const sortedMultiSorts = [...sortingState.multiSort.sorts]
        .sort((a, b) => a.priority - b.priority)
        .filter(s => s.direction !== 'none');

      sortedMultiSorts.forEach(sort => {
        const config = sortConfigs.find(c => c.columnId === sort.columnId);
        summary.push({
          columnId: sort.columnId,
          label: config?.label || sort.columnId,
          direction: sort.direction,
          priority: sort.priority,
        });
      });
    }

    return summary;
  }, [sortingState, sortConfigs]);

  return {
    // State
    currentSort: sortingState.currentSort,
    multiSort: sortingState.multiSort,
    sortHistory: sortingState.sortHistory,
    lastSortTime: sortingState.lastSortTime,
    sortConfigs,

    // Actions
    setSort,
    addMultiSort,
    removeMultiSort,
    clearSorts,
    toggleSort,

    // Data operations
    sortData,
    getSortedData,

    // TanStack Table integration
    getTanStackSorting,
    setTanStackSorting,

    // Utilities
    getCurrentSortDirection,
    getSortConfig,
    addCustomSortConfig,
    getSortSummary,
  };
};

// Compare values based on type
function compareValues(a: any, b: any, type: SortType): number {
  // Handle null/undefined values
  if (a === null || a === undefined) {
    return b === null || b === undefined ? 0 : -1;
  }
  if (b === null || b === undefined) {
    return 1;
  }

  switch (type) {
    case 'alphanumeric':
      return String(a).localeCompare(String(b));

    case 'numeric':
      return Number(a) - Number(b);

    case 'date':
      const dateA = a instanceof Date ? a : new Date(a);
      const dateB = b instanceof Date ? b : new Date(b);
      return dateA.getTime() - dateB.getTime();

    case 'boolean':
      return Number(Boolean(a)) - Number(Boolean(b));

    case 'custom':
      // Custom sorting should be handled by customSortFn
      return 0;

    default:
      return String(a).localeCompare(String(b));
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

// Export types
export type {
  SortDirection,
  SortType,
  CustomSortFunction,
  SortConfig,
  MultiSortState,
  SortingControllerState,
};

