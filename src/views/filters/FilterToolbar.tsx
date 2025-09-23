/**
 * Filter Toolbar Component
 * 
 * Combines all filter components into a cohesive filtering interface with
 * filter management features like save, load, and clear filters.
 */

import React, { useState, useCallback } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { cn } from '../../utils/classNames';
import { useFilterState } from '../../controllers/filters/useFilterState';
import { GlobalSearch } from './GlobalSearch';
import { CategoryFilter } from './CategoryFilter';
import { StatusFilter } from './StatusFilter';
import { SupplierFilter } from './SupplierFilter';
import { StockFilter } from './StockFilter';

// Filter toolbar props
export interface FilterToolbarProps {
  data: any[];
  onFiltersChange?: (filteredData: any[]) => void;
  onFilterSummaryChange?: (summary: any) => void;
  className?: string;
  showGlobalSearch?: boolean;
  showCategoryFilter?: boolean;
  showStatusFilter?: boolean;
  showSupplierFilter?: boolean;
  showStockFilter?: boolean;
  showFilterActions?: boolean;
  showFilterSummary?: boolean;
  collapsed?: boolean;
  enablePresets?: boolean;
}

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  data,
  onFiltersChange,
  onFilterSummaryChange,
  className,
  showGlobalSearch = true,
  showCategoryFilter = true,
  showStatusFilter = true,
  showSupplierFilter = true,
  showStockFilter = true,
  showFilterActions = true,
  showFilterSummary = true,
  collapsed = false,
  enablePresets = true,
}) => {
  // State
  const [isCollapsed, setIsCollapsed] = useState(collapsed);
  const [showPresets, setShowPresets] = useState(false);

  // Filter state hook
  const filterState = useFilterState(data, {
    enablePresets,
    enableSnapshots: true,
    enableAutoSave: true,
  });

  // Handle filter changes
  const handleFiltersChange = useCallback(() => {
    const filteredData = filterState.getFilteredData();
    const summary = filterState.getFilterSummary();
    
    onFiltersChange?.(filteredData);
    onFilterSummaryChange?.(summary);
  }, [filterState, onFiltersChange, onFilterSummaryChange]);

  // Handle global search change
  const handleGlobalSearchChange = useCallback(() => {
    handleFiltersChange();
  }, [handleFiltersChange]);

  // Handle category filter change
  const handleCategoryFilterChange = useCallback(() => {
    handleFiltersChange();
  }, [handleFiltersChange]);

  // Handle status filter change
  const handleStatusFilterChange = useCallback(() => {
    handleFiltersChange();
  }, [handleFiltersChange]);

  // Handle supplier filter change
  const handleSupplierFilterChange = useCallback(() => {
    handleFiltersChange();
  }, [handleFiltersChange]);

  // Handle stock filter change
  const handleStockFilterChange = useCallback(() => {
    handleFiltersChange();
  }, [handleFiltersChange]);

  // Handle clear all filters
  const handleClearAllFilters = useCallback(() => {
    filterState.clearAllFilters();
    handleFiltersChange();
  }, [filterState, handleFiltersChange]);

  // Handle reset to default
  const handleResetToDefault = useCallback(() => {
    filterState.resetToDefault();
    handleFiltersChange();
  }, [filterState, handleFiltersChange]);

  // Toggle collapse
  const toggleCollapse = useCallback(() => {
    setIsCollapsed(prev => !prev);
  }, []);

  // Toggle presets
  const togglePresets = useCallback(() => {
    setShowPresets(prev => !prev);
  }, []);

  // Get active filters count
  const getActiveFiltersCount = () => {
    const summary = filterState.getFilterSummary();
    return summary.totalActive;
  };

  const activeFiltersCount = getActiveFiltersCount();
  const hasActiveFilters = activeFiltersCount > 0;

  return (
    <div className={cn('bg-white border border-gray-200 rounded-lg shadow-sm', className)}>
      {/* Toolbar Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Icon name="filter" size="sm" className="text-gray-500" />
          <h3 className="text-sm font-medium text-gray-900">Filters</h3>
          {hasActiveFilters && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {activeFiltersCount} active
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Filter Actions */}
          {showFilterActions && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearAllFilters}
                disabled={!hasActiveFilters}
                className="text-xs"
              >
                <Icon name="x" size="xs" className="mr-1" />
                Clear All
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetToDefault}
                className="text-xs"
              >
                <Icon name="refresh" size="xs" className="mr-1" />
                Reset
              </Button>
            </>
          )}

          {/* Presets */}
          {enablePresets && (
            <Button
              variant="ghost"
              size="sm"
              onClick={togglePresets}
              className="text-xs"
            >
              <Icon name="settings" size="xs" className="mr-1" />
              Presets
            </Button>
          )}

          {/* Collapse Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleCollapse}
            className="text-xs"
          >
            <Icon
              name={isCollapsed ? 'chevron-down' : 'chevron-up'}
              size="xs"
              className="mr-1"
            />
            {isCollapsed ? 'Show' : 'Hide'}
          </Button>
        </div>
      </div>

      {/* Filter Summary */}
      {showFilterSummary && hasActiveFilters && (
        <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
          <div className="text-xs text-gray-600">
            {filterState.getFilterSummary().summary.map((item: any, index: number) => (
              <span key={index}>
                {item.type}: {item.value}
                {index < filterState.getFilterSummary().summary.length - 1 && ', '}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Filter Controls */}
      {!isCollapsed && (
        <div className="p-4 space-y-4">
          {/* Global Search */}
          {showGlobalSearch && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Global Search
              </label>
              <GlobalSearch
                data={data}
                onSearchChange={handleGlobalSearchChange}
                className="w-full"
              />
            </div>
          )}

          {/* Filter Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category Filter */}
            {showCategoryFilter && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <CategoryFilter
                  data={data}
                  onFilterChange={handleCategoryFilterChange}
                  className="w-full"
                />
              </div>
            )}

            {/* Status Filter */}
            {showStatusFilter && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <StatusFilter
                  data={data}
                  onFilterChange={handleStatusFilterChange}
                  className="w-full"
                />
              </div>
            )}

            {/* Supplier Filter */}
            {showSupplierFilter && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Supplier
                </label>
                <SupplierFilter
                  data={data}
                  onFilterChange={handleSupplierFilterChange}
                  className="w-full"
                />
              </div>
            )}

            {/* Stock Filter */}
            {showStockFilter && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock Level
                </label>
                <StockFilter
                  data={data}
                  onFilterChange={handleStockFilterChange}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Presets Panel */}
      {showPresets && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium text-gray-900">Filter Presets</h4>
              <Button
                variant="ghost"
                size="xs"
                onClick={() => setShowPresets(false)}
                className="text-xs"
              >
                <Icon name="x" size="xs" />
              </Button>
            </div>
            
            <div className="space-y-2">
              {filterState.filterPresets.length === 0 ? (
                <div className="text-sm text-gray-500 text-center py-4">
                  No presets saved yet
                </div>
              ) : (
                filterState.filterPresets.map((preset) => (
                  <div
                    key={preset.id}
                    className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-md"
                  >
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {preset.name}
                      </div>
                      {preset.description && (
                        <div className="text-xs text-gray-500">
                          {preset.description}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => {
                          filterState.applyPreset(preset.id);
                          handleFiltersChange();
                        }}
                        className="text-xs"
                      >
                        Apply
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => filterState.deletePreset(preset.id)}
                        className="text-xs text-red-600 hover:text-red-700"
                      >
                        <Icon name="trash" size="xs" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Export types
export type { FilterToolbarProps };

