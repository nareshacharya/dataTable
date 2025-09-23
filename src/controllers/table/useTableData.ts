import { useState, useEffect, useCallback } from 'react';
import { Ingredient } from '../../models/ingredient';
import { ApiResponse, PaginationParams } from '../../models/api';
import { ingredientService } from '../../services/ingredientService';
import { getFeaturesConfig } from '../../config/features';
import { useFilterState } from '../filters';

interface UseTableDataOptions {
  autoLoad?: boolean;
  pageSize?: number;
  cacheEnabled?: boolean;
  refreshInterval?: number;
  enableAutoRefresh?: boolean;
  enableFiltering?: boolean;
  enableSearch?: boolean;
}

interface UseTableDataReturn {
  data: Ingredient[];
  isLoading: boolean;
  error: string | null;
  totalRows: number;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  loadData: (params?: PaginationParams) => Promise<void>;
  refreshData: () => Promise<void>;
  loadNextPage: () => Promise<void>;
  loadPreviousPage: () => Promise<void>;
  loadPage: (page: number) => Promise<void>;
  searchData: (query: string) => Promise<void>;
  clearError: () => void;
}

export const useTableData = (options: UseTableDataOptions = {}): UseTableDataReturn => {
  const {
    autoLoad = true,
    pageSize = 10,
    cacheEnabled = true,
    refreshInterval,
    enableAutoRefresh = true,
    enableFiltering = true,
    enableSearch = true,
  } = options;

  const featureConfig = getFeaturesConfig();
  
  const [data, setData] = useState<Ingredient[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalRows, setTotalRows] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPreviousPage, setHasPreviousPage] = useState(false);

  // Get filter state if filtering is enabled
  const filterState = enableFiltering ? useFilterState(data) : null;

  // Calculate pagination info
  const calculatePaginationInfo = useCallback((total: number, page: number, size: number) => {
    const pages = Math.ceil(total / size);
    setTotalPages(pages);
    setHasNextPage(page < pages);
    setHasPreviousPage(page > 1);
  }, []);

  // Load data function
  const loadData = useCallback(async (params?: PaginationParams) => {

    setIsLoading(true);
    setError(null);

    try {
      const paginationParams: PaginationParams = {
        page: params?.page || currentPage,
        limit: params?.limit || pageSize,
        sortBy: params?.sortBy,
        sortOrder: params?.sortOrder,
        search: params?.search || (enableSearch && filterState?.globalSearch.query) || undefined,
        filters: params?.filters || (enableFiltering && filterState?.activeFilters) || undefined,
      };

      let response: ApiResponse<Ingredient[]>;

      if (featureConfig.data.useMockData) {
        // Use mock data service
        response = await ingredientService.getMockIngredients(paginationParams);
      } else {
        // Use real API service
        response = await ingredientService.getIngredients(paginationParams);
      }

      if (response.success && response.data) {
        setData(response.data);
        setTotalRows(response.total || response.data.length);
        setCurrentPage(paginationParams.page || 1);
        calculatePaginationInfo(response.total || response.data.length, paginationParams.page || 1, pageSize);
      } else {
        setError(response.message || 'Failed to load data');
        setData([]);
        setTotalRows(0);
        setCurrentPage(1);
        setTotalPages(0);
        setHasNextPage(false);
        setHasPreviousPage(false);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setData([]);
      setTotalRows(0);
      setCurrentPage(1);
      setTotalPages(0);
      setHasNextPage(false);
      setHasPreviousPage(false);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, pageSize, featureConfig, calculatePaginationInfo, enableSearch, enableFiltering, filterState]);

  // Refresh data function
  const refreshData = useCallback(async () => {
    await loadData({ page: currentPage, limit: pageSize });
  }, [loadData, currentPage, pageSize]);

  // Load next page
  const loadNextPage = useCallback(async () => {
    if (hasNextPage && !isLoading) {
      const nextPage = currentPage + 1;
      await loadData({ page: nextPage, limit: pageSize });
    }
  }, [hasNextPage, isLoading, currentPage, pageSize, loadData]);

  // Load previous page
  const loadPreviousPage = useCallback(async () => {
    if (hasPreviousPage && !isLoading) {
      const prevPage = currentPage - 1;
      await loadData({ page: prevPage, limit: pageSize });
    }
  }, [hasPreviousPage, isLoading, currentPage, pageSize, loadData]);

  // Load specific page
  const loadPage = useCallback(async (page: number) => {
    if (page >= 1 && page <= totalPages && !isLoading) {
      await loadData({ page, limit: pageSize });
    }
  }, [totalPages, isLoading, pageSize, loadData]);

  // Search data function
  const searchData = useCallback(async (query: string) => {
    await loadData({ 
      page: 1, 
      limit: pageSize, 
      search: query.trim() || undefined 
    });
  }, [pageSize, loadData]);

  // Clear error function
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Auto-load data on mount
  useEffect(() => {
    if (autoLoad) {
      loadData();
    }
  }, [autoLoad, loadData]);

  // Reload data when filter state changes
  useEffect(() => {
    if (enableFiltering && filterState && autoLoad) {
      loadData();
    }
  }, [filterState?.activeFilters, filterState?.globalSearch.query, enableFiltering, autoLoad, loadData]);

  // Set up refresh interval if specified
  useEffect(() => {
    if (refreshInterval && refreshInterval > 0) {
      const interval = setInterval(() => {
        if (!isLoading) {
          refreshData();
        }
      }, refreshInterval);

      return () => clearInterval(interval);
    }
  }, [refreshInterval, refreshData, isLoading]);

  // Update pagination info when data changes
  useEffect(() => {
    calculatePaginationInfo(totalRows, currentPage, pageSize);
  }, [totalRows, currentPage, pageSize, calculatePaginationInfo]);

  return {
    data,
    isLoading,
    error,
    totalRows,
    currentPage,
    totalPages,
    hasNextPage,
    hasPreviousPage,
    loadData,
    refreshData,
    loadNextPage,
    loadPreviousPage,
    loadPage,
    searchData,
    clearError,
  };
};
