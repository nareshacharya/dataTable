import { useState, useCallback, useEffect } from 'react';
import {
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  RowSelectionState,
  PaginationState,
} from '@tanstack/react-table';
import { useLocalStorage } from '../useLocalStorage';
import { UserPreferences } from '../../models/user';
import { useFilterState } from '../filters';

interface UseTableStateOptions {
  initialSorting?: SortingState;
  initialFilters?: ColumnFiltersState;
  initialColumnVisibility?: VisibilityState;
  initialRowSelection?: RowSelectionState;
  pageSize?: number;
  persistState?: boolean;
  stateKey?: string;
  enableFiltering?: boolean;
  enableSearch?: boolean;
  data?: any[];
}

interface UseTableStateReturn {
  sorting: SortingState;
  setSorting: (sorting: SortingState) => void;
  columnFilters: ColumnFiltersState;
  setColumnFilters: (filters: ColumnFiltersState) => void;
  columnVisibility: VisibilityState;
  setColumnVisibility: (visibility: VisibilityState) => void;
  rowSelection: RowSelectionState;
  setRowSelection: (selection: RowSelectionState) => void;
  pagination: PaginationState;
  setPagination: (pagination: PaginationState) => void;
  resetTable: () => void;
  savePreferences: () => void;
  loadPreferences: () => void;
}

interface TableState {
  sorting: SortingState;
  columnFilters: ColumnFiltersState;
  columnVisibility: VisibilityState;
  rowSelection: RowSelectionState;
  pagination: PaginationState;
}

export const useTableState = (options: UseTableStateOptions = {}): UseTableStateReturn => {
  const {
    initialSorting = [],
    initialFilters = [],
    initialColumnVisibility = {},
    initialRowSelection = {},
    pageSize = 10,
    persistState = true,
    stateKey = 'table-state',
    enableFiltering = true,
    enableSearch = true,
    data = [],
  } = options;

  const { getItem, setItem, removeItem } = useLocalStorage();
  
  // Get filter state if filtering is enabled
  const filterState = enableFiltering ? useFilterState(data) : null;

  // Initialize state
  const [sorting, setSortingState] = useState<SortingState>(initialSorting);
  const [columnFilters, setColumnFiltersState] = useState<ColumnFiltersState>(initialFilters);
  const [columnVisibility, setColumnVisibilityState] = useState<VisibilityState>(initialColumnVisibility);
  const [rowSelection, setRowSelectionState] = useState<RowSelectionState>(initialRowSelection);
  const [pagination, setPaginationState] = useState<PaginationState>({
    pageIndex: 0,
    pageSize,
  });

  // Load saved state on mount
  useEffect(() => {
    if (persistState) {
      loadPreferences();
    }
  }, [persistState]);

  // Save state whenever it changes
  useEffect(() => {
    if (persistState) {
      const timeoutId = setTimeout(() => {
        savePreferences();
      }, 500); // Debounce saves

      return () => clearTimeout(timeoutId);
    }
  }, [sorting, columnFilters, columnVisibility, rowSelection, pagination, persistState]);

  // Set sorting with validation
  const setSorting = useCallback((newSorting: SortingState) => {
    setSortingState(newSorting);
  }, []);

  // Set column filters with validation
  const setColumnFilters = useCallback((newFilters: ColumnFiltersState) => {
    setColumnFiltersState(newFilters);
  }, []);

  // Set column visibility with validation
  const setColumnVisibility = useCallback((newVisibility: VisibilityState) => {
    setColumnVisibilityState(newVisibility);
  }, []);

  // Set row selection with validation
  const setRowSelection = useCallback((newSelection: RowSelectionState) => {
    setRowSelectionState(newSelection);
  }, []);

  // Set pagination with validation
  const setPagination = useCallback((newPagination: PaginationState) => {
    setPaginationState(newPagination);
  }, []);

  // Save table state to localStorage
  const savePreferences = useCallback(() => {
    try {
      const tableState: TableState = {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
        pagination,
      };

      // Get existing user preferences
      const existingPreferences = getItem<UserPreferences>('user-preferences', {
        theme: 'light',
        language: 'en',
        tablePreferences: {},
      });

      // Update table preferences
      const updatedPreferences: UserPreferences = {
        ...existingPreferences,
        tablePreferences: {
          ...existingPreferences.tablePreferences,
          [stateKey]: tableState,
        },
      };

      setItem('user-preferences', updatedPreferences);
    } catch (error) {
      console.warn('Failed to save table state:', error);
    }
  }, [sorting, columnFilters, columnVisibility, rowSelection, pagination, stateKey, getItem, setItem]);

  // Load table state from localStorage
  const loadPreferences = useCallback(() => {
    try {
      const userPreferences = getItem<UserPreferences>('user-preferences');
      
      if (userPreferences?.tablePreferences?.[stateKey]) {
        const savedState = userPreferences.tablePreferences[stateKey] as TableState;
        
        // Restore state with fallbacks
        setSortingState(savedState.sorting || initialSorting);
        setColumnFiltersState(savedState.columnFilters || initialFilters);
        setColumnVisibilityState(savedState.columnVisibility || initialColumnVisibility);
        setRowSelectionState(savedState.rowSelection || initialRowSelection);
        setPaginationState(savedState.pagination || { pageIndex: 0, pageSize });
      }
    } catch (error) {
      console.warn('Failed to load table state:', error);
    }
  }, [stateKey, initialSorting, initialFilters, initialColumnVisibility, initialRowSelection, pageSize, getItem]);

  // Reset table state to initial values
  const resetTable = useCallback(() => {
    setSortingState(initialSorting);
    setColumnFiltersState(initialFilters);
    setColumnVisibilityState(initialColumnVisibility);
    setRowSelectionState(initialRowSelection);
    setPaginationState({ pageIndex: 0, pageSize });

    // Clear saved state
    if (persistState) {
      try {
        const existingPreferences = getItem<UserPreferences>('user-preferences');
        if (existingPreferences?.tablePreferences) {
          const updatedPreferences = {
            ...existingPreferences,
            tablePreferences: {
              ...existingPreferences.tablePreferences,
              [stateKey]: undefined,
            },
          };
          setItem('user-preferences', updatedPreferences);
        }
      } catch (error) {
        console.warn('Failed to clear saved table state:', error);
      }
    }
  }, [
    initialSorting,
    initialFilters,
    initialColumnVisibility,
    initialRowSelection,
    pageSize,
    persistState,
    stateKey,
    getItem,
    setItem,
  ]);

  return {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    columnVisibility,
    setColumnVisibility,
    rowSelection,
    setRowSelection,
    pagination,
    setPagination,
    resetTable,
    savePreferences,
    loadPreferences,
  };
};
