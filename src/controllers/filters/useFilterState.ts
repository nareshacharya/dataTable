/**
 * Filter State Controller
 * 
 * Manages the overall filter state, provides filter presets, and handles
 * filter persistence and restoration.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { ColumnFiltersState, SortingState } from '../../models/table';
import { Ingredient } from '../../models/ingredient';
import { useLocalStorage } from '../useLocalStorage';
import { useGlobalSearch } from './useGlobalSearch';
import { useMultiFilter } from './useMultiFilter';
import { useColumnFilters } from './useColumnFilters';
import { useSorting } from './useSorting';

// Filter state type
export type FilterStateType = 'global' | 'multi' | 'column' | 'sort' | 'combined';

// Filter state snapshot
export interface FilterStateSnapshot {
  id: string;
  name: string;
  description?: string;
  timestamp: number;
  globalSearch: {
    query: string;
    isSearching: boolean;
  };
  multiFilter: {
    activeFilters: string[];
    appliedFilters: any[];
  };
  columnFilters: Array<{
    columnId: string;
    value: any;
    isActive: boolean;
  }>;
  sorting: {
    currentSort: SortingState | null;
    multiSort: any;
  };
  metadata: {
    resultCount: number;
    totalCount: number;
    appliedAt: Date;
  };
}

// Filter preset
export interface FilterPreset {
  id: string;
  name: string;
  description?: string;
  category: string;
  tags: string[];
  snapshot: FilterStateSnapshot;
  isDefault: boolean;
  isPublic: boolean;
  createdAt: Date;
  createdBy: string;
  lastUsed?: Date;
  useCount: number;
}

// Filter state manager options
export interface FilterStateManagerOptions {
  enableAutoSave?: boolean;
  autoSaveInterval?: number;
  enablePresets?: boolean;
  enableSnapshots?: boolean;
  maxSnapshots?: number;
  enableSharing?: boolean;
}

// Combined filter state
export interface CombinedFilterState {
  globalSearch: string;
  multiFilters: any[];
  columnFilters: ColumnFiltersState[];
  sorting: SortingState[];
  isActive: boolean;
  lastUpdated: number;
  resultCount: number;
}

export const useFilterState = <T = Ingredient>(
  data: T[],
  options: FilterStateManagerOptions = {}
) => {
  const {
    enableAutoSave = true,
    autoSaveInterval = 30000, // 30 seconds
    enablePresets = true,
    enableSnapshots = true,
    maxSnapshots = 10,
    enableSharing = false,
  } = options;

  // Initialize filter controllers
  const globalSearch = useGlobalSearch(data);
  const multiFilter = useMultiFilter(data);
  const columnFilters = useColumnFilters(data, []);
  const sorting = useSorting(data);

  // State
  const [filterPresets, setFilterPresets] = useState<FilterPreset[]>([]);
  const [filterSnapshots, setFilterSnapshots] = useState<FilterStateSnapshot[]>([]);
  const [currentSnapshot, setCurrentSnapshot] = useState<FilterStateSnapshot | null>(null);
  const [isAutoSaving, setIsAutoSaving] = useState(false);

  // Local storage for presets and snapshots
  const { value: savedPresets, setValue: setSavedPresets } = useLocalStorage<FilterPreset[]>(
    'filter-presets',
    [],
    { version: '1.0.0' }
  );

  const { value: savedSnapshots, setValue: setSavedSnapshots } = useLocalStorage<FilterStateSnapshot[]>(
    'filter-snapshots',
    [],
    { version: '1.0.0' }
  );

  // Initialize with saved data
  useEffect(() => {
    if (savedPresets.length > 0) {
      setFilterPresets(savedPresets);
    }
  }, [savedPresets]);

  useEffect(() => {
    if (savedSnapshots.length > 0) {
      setFilterSnapshots(savedSnapshots);
    }
  }, [savedSnapshots]);

  // Create current state snapshot
  const createSnapshot = useCallback(
    (name: string, description?: string): FilterStateSnapshot => {
      const filteredData = getFilteredData();
      
      return {
        id: `snapshot-${Date.now()}`,
        name,
        description,
        timestamp: Date.now(),
        globalSearch: {
          query: globalSearch.query,
          isSearching: globalSearch.isSearching,
        },
        multiFilter: {
          activeFilters: multiFilter.activeFilters,
          appliedFilters: multiFilter.appliedFilters,
        },
        columnFilters: columnFilters.columnFilters.map(filter => ({
          columnId: filter.columnId,
          value: filter.value,
          isActive: filter.isActive,
        })),
        sorting: {
          currentSort: sorting.currentSort,
          multiSort: sorting.multiSort,
        },
        metadata: {
          resultCount: filteredData.length,
          totalCount: data.length,
          appliedAt: new Date(),
        },
      };
    },
    [globalSearch, multiFilter, columnFilters, sorting, data]
  );

  // Apply snapshot to current state
  const applySnapshot = useCallback(
    (snapshot: FilterStateSnapshot) => {
      // Apply global search
      globalSearch.setGlobalFilterValue(snapshot.globalSearch.query);

      // Apply multi-filters
      snapshot.multiFilter.activeFilters.forEach(filterId => {
        multiFilter.toggleFilter(filterId);
      });

      // Apply column filters
      snapshot.columnFilters.forEach(filter => {
        if (filter.isActive) {
          columnFilters.updateFilter(filter.columnId, filter.value);
          columnFilters.toggleFilter(filter.columnId);
        }
      });

      // Apply sorting
      if (snapshot.sorting.currentSort) {
        sorting.setSort(
          snapshot.sorting.currentSort.id,
          snapshot.sorting.currentSort.desc ? 'desc' : 'asc'
        );
      }

      setCurrentSnapshot(snapshot);
    },
    [globalSearch, multiFilter, columnFilters, sorting]
  );

  // Save snapshot
  const saveSnapshot = useCallback(
    (name: string, description?: string) => {
      const snapshot = createSnapshot(name, description);
      const newSnapshots = [snapshot, ...filterSnapshots].slice(0, maxSnapshots);
      
      setFilterSnapshots(newSnapshots);
      setSavedSnapshots(newSnapshots);
      
      return snapshot;
    },
    [createSnapshot, filterSnapshots, maxSnapshots, setSavedSnapshots]
  );

  // Load snapshot
  const loadSnapshot = useCallback(
    (snapshotId: string) => {
      const snapshot = filterSnapshots.find(s => s.id === snapshotId);
      if (snapshot) {
        applySnapshot(snapshot);
        return snapshot;
      }
      return null;
    },
    [filterSnapshots, applySnapshot]
  );

  // Delete snapshot
  const deleteSnapshot = useCallback(
    (snapshotId: string) => {
      const newSnapshots = filterSnapshots.filter(s => s.id !== snapshotId);
      setFilterSnapshots(newSnapshots);
      setSavedSnapshots(newSnapshots);
    },
    [filterSnapshots, setSavedSnapshots]
  );

  // Create filter preset
  const createPreset = useCallback(
    (name: string, description?: string, category: string = 'Custom', tags: string[] = []) => {
      const snapshot = createSnapshot(name, description);
      
      const preset: FilterPreset = {
        id: `preset-${Date.now()}`,
        name,
        description,
        category,
        tags,
        snapshot,
        isDefault: false,
        isPublic: false,
        createdAt: new Date(),
        createdBy: 'current-user', // This would come from user context
        useCount: 0,
      };

      const newPresets = [...filterPresets, preset];
      setFilterPresets(newPresets);
      setSavedPresets(newPresets);
      
      return preset;
    },
    [createSnapshot, filterPresets, setSavedPresets]
  );

  // Apply filter preset
  const applyPreset = useCallback(
    (presetId: string) => {
      const preset = filterPresets.find(p => p.id === presetId);
      if (!preset) return null;

      applySnapshot(preset.snapshot);

      // Update use count and last used
      const updatedPresets = filterPresets.map(p =>
        p.id === presetId
          ? {
              ...p,
              useCount: p.useCount + 1,
              lastUsed: new Date(),
            }
          : p
      );

      setFilterPresets(updatedPresets);
      setSavedPresets(updatedPresets);

      return preset;
    },
    [filterPresets, applySnapshot, setSavedPresets]
  );

  // Delete filter preset
  const deletePreset = useCallback(
    (presetId: string) => {
      const newPresets = filterPresets.filter(p => p.id !== presetId);
      setFilterPresets(newPresets);
      setSavedPresets(newPresets);
    },
    [filterPresets, setSavedPresets]
  );

  // Clear all filters
  const clearAllFilters = useCallback(() => {
    globalSearch.clearSearch();
    multiFilter.clearAllFilters();
    columnFilters.clearAllFilters();
    sorting.clearSorts();
    setCurrentSnapshot(null);
  }, [globalSearch, multiFilter, columnFilters, sorting]);

  // Reset to default state
  const resetToDefault = useCallback(() => {
    clearAllFilters();
    
    // Apply default preset if available
    const defaultPreset = filterPresets.find(p => p.isDefault);
    if (defaultPreset) {
      applyPreset(defaultPreset.id);
    }
  }, [clearAllFilters, filterPresets, applyPreset]);

  // Get filtered data
  const getFilteredData = useCallback(() => {
    let filteredData = data;

    // Apply global search
    if (globalSearch.query) {
      filteredData = globalSearch.getFilteredData();
    }

    // Apply multi-filters
    if (multiFilter.activeFilters.length > 0) {
      filteredData = multiFilter.getFilteredData();
    }

    // Apply column filters
    if (columnFilters.hasActiveFilters()) {
      filteredData = columnFilters.getFilteredData();
    }

    // Apply sorting
    filteredData = sorting.getSortedData();

    return filteredData;
  }, [data, globalSearch, multiFilter, columnFilters, sorting]);

  // Get combined filter state
  const getCombinedState = useCallback((): CombinedFilterState => {
    const filteredData = getFilteredData();
    const hasActiveFilters = 
      globalSearch.query ||
      multiFilter.activeFilters.length > 0 ||
      columnFilters.hasActiveFilters() ||
      sorting.currentSort !== null ||
      sorting.multiSort.sorts.length > 0;

    return {
      globalSearch: globalSearch.query,
      multiFilters: multiFilter.appliedFilters,
      columnFilters: columnFilters.getTanStackColumnFilters(),
      sorting: sorting.getTanStackSorting(),
      isActive: hasActiveFilters,
      lastUpdated: Date.now(),
      resultCount: filteredData.length,
    };
  }, [globalSearch, multiFilter, columnFilters, sorting, getFilteredData]);

  // Export filter state
  const exportFilterState = useCallback(() => {
    const state = getCombinedState();
    const exportData = {
      ...state,
      presets: filterPresets,
      snapshots: filterSnapshots,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `filter-state-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [getCombinedState, filterPresets, filterSnapshots]);

  // Import filter state
  const importFilterState = useCallback(
    (file: File): Promise<boolean> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string);
            
            // Apply imported state
            if (data.globalSearch) {
              globalSearch.setGlobalFilterValue(data.globalSearch);
            }
            
            if (data.columnFilters) {
              columnFilters.setTanStackColumnFilters(data.columnFilters);
            }
            
            if (data.sorting) {
              sorting.setTanStackSorting(data.sorting);
            }

            // Import presets and snapshots if available
            if (data.presets) {
              setFilterPresets(data.presets);
              setSavedPresets(data.presets);
            }
            
            if (data.snapshots) {
              setFilterSnapshots(data.snapshots);
              setSavedSnapshots(data.snapshots);
            }

            resolve(true);
          } catch (error) {
            reject(new Error('Invalid filter state file'));
          }
        };
        
        reader.onerror = () => {
          reject(new Error('Failed to read filter state file'));
        };
        
        reader.readAsText(file);
      });
    },
    [globalSearch, columnFilters, sorting, setSavedPresets, setSavedSnapshots]
  );

  // Auto-save functionality
  useEffect(() => {
    if (!enableAutoSave) return;

    const interval = setInterval(() => {
      const state = getCombinedState();
      if (state.isActive && !isAutoSaving) {
        setIsAutoSaving(true);
        
        // Auto-save as snapshot
        const autoSnapshot = createSnapshot('Auto-save', 'Automatically saved filter state');
        const newSnapshots = [autoSnapshot, ...filterSnapshots].slice(0, maxSnapshots);
        
        setFilterSnapshots(newSnapshots);
        setSavedSnapshots(newSnapshots);
        
        setIsAutoSaving(false);
      }
    }, autoSaveInterval);

    return () => clearInterval(interval);
  }, [enableAutoSave, autoSaveInterval, getCombinedState, isAutoSaving, createSnapshot, filterSnapshots, maxSnapshots, setSavedSnapshots]);

  // Get filter summary
  const getFilterSummary = useCallback(() => {
    const state = getCombinedState();
    const summary = [];

    if (state.globalSearch) {
      summary.push({
        type: 'Global Search',
        value: state.globalSearch,
        count: 1,
      });
    }

    if (state.multiFilters.length > 0) {
      summary.push({
        type: 'Multi Filters',
        value: state.multiFilters.map(f => f.label).join(', '),
        count: state.multiFilters.length,
      });
    }

    if (state.columnFilters.length > 0) {
      summary.push({
        type: 'Column Filters',
        value: `${state.columnFilters.length} active`,
        count: state.columnFilters.length,
      });
    }

    if (state.sorting.length > 0) {
      summary.push({
        type: 'Sorting',
        value: `${state.sorting.length} column(s)`,
        count: state.sorting.length,
      });
    }

    return {
      summary,
      totalActive: summary.length,
      resultCount: state.resultCount,
      totalCount: data.length,
      lastUpdated: state.lastUpdated,
    };
  }, [getCombinedState, data]);

  return {
    // State
    filterPresets,
    filterSnapshots,
    currentSnapshot,
    isAutoSaving,

    // Snapshot management
    createSnapshot,
    saveSnapshot,
    loadSnapshot,
    deleteSnapshot,
    applySnapshot,

    // Preset management
    createPreset,
    applyPreset,
    deletePreset,

    // Filter operations
    clearAllFilters,
    resetToDefault,
    getFilteredData,
    getCombinedState,

    // Import/Export
    exportFilterState,
    importFilterState,

    // Utilities
    getFilterSummary,

    // Individual controllers
    globalSearch,
    multiFilter,
    columnFilters,
    sorting,
  };
};

// Export types
export type {
  FilterStateType,
  FilterStateSnapshot,
  FilterPreset,
  FilterStateManagerOptions,
  CombinedFilterState,
};
