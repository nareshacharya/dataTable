/**
 * Active Filters Display Component
 * 
 * Shows currently applied filters with the ability to remove individual
 * filters or clear all filters.
 */

import React, { useCallback } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { cn } from '../../utils/classNames';
import { useFilterState } from '../../controllers/filters/useFilterState';
import { CategoryBadge } from './CategoryFilter';
import { StatusBadge } from './StatusFilter';
import { SupplierBadge } from './SupplierFilter';
import { StockLevelBadge } from './StockFilter';

// Active filters props
export interface ActiveFiltersProps {
  data: any[];
  onFiltersChange?: (filteredData: any[]) => void;
  className?: string;
  showClearAll?: boolean;
  showFilterCount?: boolean;
  maxVisibleFilters?: number;
  collapsed?: boolean;
}

export const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  data,
  onFiltersChange,
  className,
  showClearAll = true,
  showFilterCount = true,
  maxVisibleFilters = 10,
  collapsed = false,
}) => {
  // Filter state hook
  const filterState = useFilterState(data);

  // Handle filter removal
  const handleRemoveFilter = useCallback(
    (filterType: string, filterValue: any) => {
      switch (filterType) {
        case 'globalSearch':
          filterState.globalSearch.clearSearch();
          break;
        case 'category':
          filterState.multiFilter.updateFilter('category-filter', []);
          break;
        case 'status':
          filterState.multiFilter.updateFilter('status-filter', []);
          break;
        case 'supplier':
          filterState.multiFilter.updateFilter('supplier-filter', []);
          break;
        case 'stock':
          filterState.multiFilter.updateFilter('stock-level-filter', []);
          break;
        default:
          // Handle other filter types
          break;
      }
      
      onFiltersChange?.(filterState.getFilteredData());
    },
    [filterState, onFiltersChange]
  );

  // Handle clear all filters
  const handleClearAllFilters = useCallback(() => {
    filterState.clearAllFilters();
    onFiltersChange?.(filterState.getFilteredData());
  }, [filterState, onFiltersChange]);

  // Get active filters
  const getActiveFilters = () => {
    const filters: Array<{
      id: string;
      type: string;
      label: string;
      value: any;
      component: React.ReactNode;
    }> = [];

    // Global search
    if (filterState.globalSearch.query) {
      filters.push({
        id: 'global-search',
        type: 'globalSearch',
        label: 'Search',
        value: filterState.globalSearch.query,
        component: (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <Icon name="search" size="xs" className="mr-1" />
            "{filterState.globalSearch.query}"
          </span>
        ),
      });
    }

    // Category filters
    const categoryFilter = filterState.multiFilter.filters.find(f => f.id === 'category-filter');
    if (categoryFilter && Array.isArray(categoryFilter.value) && categoryFilter.value.length > 0) {
      categoryFilter.value.forEach((category: string) => {
        filters.push({
          id: `category-${category}`,
          type: 'category',
          label: 'Category',
          value: category,
          component: (
            <CategoryBadge
              category={category}
              onRemove={() => {
                const newValue = categoryFilter.value.filter((c: string) => c !== category);
                filterState.multiFilter.updateFilter('category-filter', newValue);
                onFiltersChange?.(filterState.getFilteredData());
              }}
            />
          ),
        });
      });
    }

    // Status filters
    const statusFilter = filterState.multiFilter.filters.find(f => f.id === 'status-filter');
    if (statusFilter && Array.isArray(statusFilter.value) && statusFilter.value.length > 0) {
      statusFilter.value.forEach((status: string) => {
        filters.push({
          id: `status-${status}`,
          type: 'status',
          label: 'Status',
          value: status,
          component: (
            <StatusBadge
              status={status}
              onRemove={() => {
                const newValue = statusFilter.value.filter((s: string) => s !== status);
                filterState.multiFilter.updateFilter('status-filter', newValue);
                onFiltersChange?.(filterState.getFilteredData());
              }}
            />
          ),
        });
      });
    }

    // Supplier filters
    const supplierFilter = filterState.multiFilter.filters.find(f => f.id === 'supplier-filter');
    if (supplierFilter && Array.isArray(supplierFilter.value) && supplierFilter.value.length > 0) {
      supplierFilter.value.forEach((supplier: string) => {
        filters.push({
          id: `supplier-${supplier}`,
          type: 'supplier',
          label: 'Supplier',
          value: supplier,
          component: (
            <SupplierBadge
              supplier={supplier}
              onRemove={() => {
                const newValue = supplierFilter.value.filter((s: string) => s !== supplier);
                filterState.multiFilter.updateFilter('supplier-filter', newValue);
                onFiltersChange?.(filterState.getFilteredData());
              }}
            />
          ),
        });
      });
    }

    // Stock level filters
    const stockFilter = filterState.multiFilter.filters.find(f => f.id === 'stock-level-filter');
    if (stockFilter && Array.isArray(stockFilter.value) && stockFilter.value.length > 0) {
      stockFilter.value.forEach((stockLevel: string) => {
        filters.push({
          id: `stock-${stockLevel}`,
          type: 'stock',
          label: 'Stock Level',
          value: stockLevel,
          component: (
            <StockLevelBadge
              stockLevel={stockLevel}
              onRemove={() => {
                const newValue = stockFilter.value.filter((s: string) => s !== stockLevel);
                filterState.multiFilter.updateFilter('stock-level-filter', newValue);
                onFiltersChange?.(filterState.getFilteredData());
              }}
            />
          ),
        });
      });
    }

    // Column filters
    filterState.columnFilters.columnFilters.forEach(filter => {
      if (filter.isActive && filter.value !== null && filter.value !== undefined && filter.value !== '') {
        filters.push({
          id: `column-${filter.columnId}`,
          type: 'column',
          label: filter.columnId,
          value: filter.value,
          component: (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              <span className="mr-1">{filter.columnId}:</span>
              <span>{Array.isArray(filter.value) ? filter.value.join(', ') : String(filter.value)}</span>
              <button
                type="button"
                onClick={() => {
                  filterState.columnFilters.clearFilter(filter.columnId);
                  onFiltersChange?.(filterState.getFilteredData());
                }}
                className="ml-1 h-3 w-3 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-500"
                aria-label={`Remove ${filter.columnId} filter`}
              >
                <Icon name="x" size="xs" />
              </button>
            </span>
          ),
        });
      }
    });

    return filters;
  };

  const activeFilters = getActiveFilters();
  const visibleFilters = collapsed ? activeFilters.slice(0, maxVisibleFilters) : activeFilters;
  const hiddenCount = activeFilters.length - visibleFilters.length;

  if (activeFilters.length === 0) {
    return null;
  }

  return (
    <div className={cn('bg-white border border-gray-200 rounded-lg shadow-sm', className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Icon name="filter" size="sm" className="text-gray-500" />
          <span className="text-sm font-medium text-gray-900">Active Filters</span>
          {showFilterCount && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {activeFilters.length}
            </span>
          )}
        </div>
        
        {showClearAll && (
          <Button
            variant="ghost"
            size="xs"
            onClick={handleClearAllFilters}
            className="text-xs text-red-600 hover:text-red-700"
          >
            <Icon name="x" size="xs" className="mr-1" />
            Clear All
          </Button>
        )}
      </div>

      {/* Filter Badges */}
      <div className="p-3">
        <div className="flex flex-wrap gap-2">
          {visibleFilters.map((filter) => (
            <div key={filter.id}>
              {filter.component}
            </div>
          ))}
          
          {hiddenCount > 0 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
              +{hiddenCount} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// Export types
export type { ActiveFiltersProps };

