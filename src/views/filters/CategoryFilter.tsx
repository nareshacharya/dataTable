/**
 * Category Filter Component
 * 
 * Provides a dropdown or multi-select interface for filtering by ingredient
 * categories with hierarchical category support.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { cn } from '../../utils/classNames';
import { useMultiFilter } from '../../controllers/filters/useMultiFilter';

// Category filter props
export interface CategoryFilterProps {
  data: any[];
  filterId?: string;
  onFilterChange?: (categories: string[]) => void;
  className?: string;
  placeholder?: string;
  showHierarchy?: boolean;
  showCounts?: boolean;
  maxSelections?: number;
  enableSearch?: boolean;
  collapsed?: boolean;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  data,
  filterId = 'category-filter',
  onFilterChange,
  className,
  placeholder = 'Select categories...',
  showHierarchy = true,
  showCounts = true,
  maxSelections = 10,
  enableSearch = true,
  collapsed = false,
}) => {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Multi-filter hook
  const multiFilter = useMultiFilter(data);

  // Get filter options
  const filterOptions = multiFilter.getFilterOptions(filterId);

  // Extract unique categories from data
  const categories = React.useMemo(() => {
    const categoryMap = new Map<string, { count: number; path: string }>();
    
    data.forEach(item => {
      const category = item.hierarchy?.category || item.category;
      const subcategory = item.hierarchy?.subcategory || item.subcategory;
      
      if (category) {
        const path = subcategory ? `${category} > ${subcategory}` : category;
        const existing = categoryMap.get(category);
        categoryMap.set(category, {
          count: (existing?.count || 0) + 1,
          path: existing?.path || path,
        });
      }
    });

    return Array.from(categoryMap.entries())
      .map(([name, { count, path }]) => ({ name, count, path }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [data]);

  // Filter categories based on search query
  const filteredCategories = React.useMemo(() => {
    if (!searchQuery) return categories;
    
    return categories.filter(category =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.path.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [categories, searchQuery]);

  // Update selected categories when filter changes
  useEffect(() => {
    const filter = multiFilter.filters.find(f => f.id === filterId);
    if (filter && Array.isArray(filter.value)) {
      setSelectedCategories(filter.value);
    }
  }, [multiFilter.filters, filterId]);

  // Handle category selection
  const handleCategoryToggle = useCallback(
    (categoryName: string) => {
      const newSelection = selectedCategories.includes(categoryName)
        ? selectedCategories.filter(cat => cat !== categoryName)
        : [...selectedCategories, categoryName];

      if (newSelection.length <= maxSelections) {
        setSelectedCategories(newSelection);
        multiFilter.updateFilter(filterId, newSelection);
        onFilterChange?.(newSelection);
      }
    },
    [selectedCategories, maxSelections, multiFilter, filterId, onFilterChange]
  );

  // Handle select all
  const handleSelectAll = useCallback(() => {
    const allCategories = filteredCategories.map(cat => cat.name);
    const newSelection = [...new Set([...selectedCategories, ...allCategories])];
    
    if (newSelection.length <= maxSelections) {
      setSelectedCategories(newSelection);
      multiFilter.updateFilter(filterId, newSelection);
      onFilterChange?.(newSelection);
    }
  }, [filteredCategories, selectedCategories, maxSelections, multiFilter, filterId, onFilterChange]);

  // Handle clear all
  const handleClearAll = useCallback(() => {
    setSelectedCategories([]);
    multiFilter.updateFilter(filterId, []);
    onFilterChange?.([]);
  }, [multiFilter, filterId, onFilterChange]);

  // Handle search change
  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  // Toggle dropdown
  const toggleDropdown = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  // Close dropdown
  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Get display text
  const getDisplayText = useCallback(() => {
    if (selectedCategories.length === 0) {
      return placeholder;
    }
    
    if (selectedCategories.length === 1) {
      return selectedCategories[0];
    }
    
    return `${selectedCategories.length} categories selected`;
  }, [selectedCategories, placeholder]);

  return (
    <div className={cn('relative', className)}>
      {/* Filter Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={toggleDropdown}
        className={cn(
          'w-full justify-between',
          selectedCategories.length > 0 && 'border-blue-500 text-blue-700 bg-blue-50'
        )}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className="truncate">{getDisplayText()}</span>
        <Icon
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size="sm"
          className="ml-2 flex-shrink-0"
        />
      </Button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-hidden">
          {/* Search Input */}
          {enableSearch && (
            <div className="p-2 border-b border-gray-100">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search categories..."
                  className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <Icon
                  name="search"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between p-2 border-b border-gray-100">
            <div className="text-xs text-gray-500">
              {selectedCategories.length} of {maxSelections} selected
            </div>
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="xs"
                onClick={handleSelectAll}
                disabled={filteredCategories.length === 0 || selectedCategories.length >= maxSelections}
                className="text-xs"
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={handleClearAll}
                disabled={selectedCategories.length === 0}
                className="text-xs"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Categories List */}
          <div className="max-h-48 overflow-y-auto">
            {filteredCategories.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-gray-500">
                {searchQuery ? 'No categories found' : 'No categories available'}
              </div>
            ) : (
              <div className="py-1">
                {filteredCategories.map((category) => {
                  const isSelected = selectedCategories.includes(category.name);
                  const isDisabled = !isSelected && selectedCategories.length >= maxSelections;
                  
                  return (
                    <button
                      key={category.name}
                      type="button"
                      className={cn(
                        'w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                        isSelected && 'bg-blue-50 text-blue-700',
                        isDisabled && 'opacity-50 cursor-not-allowed'
                      )}
                      onClick={() => handleCategoryToggle(category.name)}
                      disabled={isDisabled}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center min-w-0 flex-1">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {}}
                            className="mr-2 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            disabled={isDisabled}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-medium">{category.name}</div>
                            {showHierarchy && category.path !== category.name && (
                              <div className="text-xs text-gray-500 truncate">
                                {category.path}
                              </div>
                            )}
                          </div>
                        </div>
                        {showCounts && (
                          <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                            {category.count}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Click outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={closeDropdown}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

// Category badge component for displaying selected categories
export interface CategoryBadgeProps {
  category: string;
  onRemove?: (category: string) => void;
  className?: string;
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  onRemove,
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800',
        className
      )}
    >
      {category}
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(category)}
          className="ml-1 h-3 w-3 rounded-full hover:bg-blue-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
          aria-label={`Remove ${category}`}
        >
          <Icon name="x" size="xs" />
        </button>
      )}
    </span>
  );
};

// Export types
export type { CategoryFilterProps, CategoryBadgeProps };

