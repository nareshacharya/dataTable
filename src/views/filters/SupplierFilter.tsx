/**
 * Supplier Filter Component
 * 
 * Provides filtering options for suppliers with supplier information display
 * and multi-supplier selection.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { cn } from '../../utils/classNames';
import { useMultiFilter } from '../../controllers/filters/useMultiFilter';

// Supplier filter props
export interface SupplierFilterProps {
  data: any[];
  filterId?: string;
  onFilterChange?: (suppliers: string[]) => void;
  className?: string;
  placeholder?: string;
  showCounts?: boolean;
  showCountry?: boolean;
  showContact?: boolean;
  maxSelections?: number;
  enableSearch?: boolean;
  collapsed?: boolean;
}

// Supplier information
interface SupplierInfo {
  name: string;
  country?: string;
  contactEmail?: string;
  contactPerson?: string;
  count: number;
}

export const SupplierFilter: React.FC<SupplierFilterProps> = ({
  data,
  filterId = 'supplier-filter',
  onFilterChange,
  className,
  placeholder = 'Select suppliers...',
  showCounts = true,
  showCountry = true,
  showContact = false,
  maxSelections = 10,
  enableSearch = true,
  collapsed = false,
}) => {
  // State
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);

  // Multi-filter hook
  const multiFilter = useMultiFilter(data);

  // Extract unique suppliers from data
  const suppliers = React.useMemo(() => {
    const supplierMap = new Map<string, SupplierInfo>();
    
    data.forEach(item => {
      const suppliers = item.suppliers || [];
      
      suppliers.forEach((supplier: any) => {
        const name = supplier.supplierName || supplier.name;
        if (name) {
          const existing = supplierMap.get(name);
          supplierMap.set(name, {
            name,
            country: supplier.country || existing?.country,
            contactEmail: supplier.email || supplier.contactEmail || existing?.contactEmail,
            contactPerson: supplier.contactPerson || existing?.contactPerson,
            count: (existing?.count || 0) + 1,
          });
        }
      });
    });

    return Array.from(supplierMap.values())
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [data]);

  // Filter suppliers based on search query
  const filteredSuppliers = React.useMemo(() => {
    if (!searchQuery) return suppliers;
    
    return suppliers.filter(supplier =>
      supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (supplier.country && supplier.country.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (supplier.contactPerson && supplier.contactPerson.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [suppliers, searchQuery]);

  // Update selected suppliers when filter changes
  useEffect(() => {
    const filter = multiFilter.filters.find(f => f.id === filterId);
    if (filter && Array.isArray(filter.value)) {
      setSelectedSuppliers(filter.value);
    }
  }, [multiFilter.filters, filterId]);

  // Handle supplier selection
  const handleSupplierToggle = useCallback(
    (supplierName: string) => {
      const newSelection = selectedSuppliers.includes(supplierName)
        ? selectedSuppliers.filter(supplier => supplier !== supplierName)
        : [...selectedSuppliers, supplierName];

      if (newSelection.length <= maxSelections) {
        setSelectedSuppliers(newSelection);
        multiFilter.updateFilter(filterId, newSelection);
        onFilterChange?.(newSelection);
      }
    },
    [selectedSuppliers, maxSelections, multiFilter, filterId, onFilterChange]
  );

  // Handle select all
  const handleSelectAll = useCallback(() => {
    const allSuppliers = filteredSuppliers.map(supplier => supplier.name);
    const newSelection = [...new Set([...selectedSuppliers, ...allSuppliers])];
    
    if (newSelection.length <= maxSelections) {
      setSelectedSuppliers(newSelection);
      multiFilter.updateFilter(filterId, newSelection);
      onFilterChange?.(newSelection);
    }
  }, [filteredSuppliers, selectedSuppliers, maxSelections, multiFilter, filterId, onFilterChange]);

  // Handle clear all
  const handleClearAll = useCallback(() => {
    setSelectedSuppliers([]);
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
    if (selectedSuppliers.length === 0) {
      return placeholder;
    }
    
    if (selectedSuppliers.length === 1) {
      return selectedSuppliers[0];
    }
    
    return `${selectedSuppliers.length} suppliers selected`;
  }, [selectedSuppliers, placeholder]);

  return (
    <div className={cn('relative', className)}>
      {/* Filter Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={toggleDropdown}
        className={cn(
          'w-full justify-between',
          selectedSuppliers.length > 0 && 'border-blue-500 text-blue-700 bg-blue-50'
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
                  placeholder="Search suppliers..."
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
              {selectedSuppliers.length} of {maxSelections} selected
            </div>
            <div className="flex space-x-1">
              <Button
                variant="ghost"
                size="xs"
                onClick={handleSelectAll}
                disabled={filteredSuppliers.length === 0 || selectedSuppliers.length >= maxSelections}
                className="text-xs"
              >
                Select All
              </Button>
              <Button
                variant="ghost"
                size="xs"
                onClick={handleClearAll}
                disabled={selectedSuppliers.length === 0}
                className="text-xs"
              >
                Clear
              </Button>
            </div>
          </div>

          {/* Suppliers List */}
          <div className="max-h-48 overflow-y-auto">
            {filteredSuppliers.length === 0 ? (
              <div className="px-3 py-4 text-center text-sm text-gray-500">
                {searchQuery ? 'No suppliers found' : 'No suppliers available'}
              </div>
            ) : (
              <div className="py-1">
                {filteredSuppliers.map((supplier) => {
                  const isSelected = selectedSuppliers.includes(supplier.name);
                  const isDisabled = !isSelected && selectedSuppliers.length >= maxSelections;
                  
                  return (
                    <button
                      key={supplier.name}
                      type="button"
                      className={cn(
                        'w-full px-3 py-2 text-left text-sm hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                        isSelected && 'bg-blue-50 text-blue-700',
                        isDisabled && 'opacity-50 cursor-not-allowed'
                      )}
                      onClick={() => handleSupplierToggle(supplier.name)}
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
                            <div className="truncate font-medium">{supplier.name}</div>
                            <div className="flex items-center space-x-2 text-xs text-gray-500">
                              {showCountry && supplier.country && (
                                <span className="truncate">
                                  <Icon name="arrow-right" size="xs" className="mr-1" />
                                  {supplier.country}
                                </span>
                              )}
                              {showContact && supplier.contactPerson && (
                                <span className="truncate">
                                  <Icon name="user" size="xs" className="mr-1" />
                                  {supplier.contactPerson}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        {showCounts && (
                          <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                            {supplier.count}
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

// Supplier badge component for displaying selected suppliers
export interface SupplierBadgeProps {
  supplier: string;
  onRemove?: (supplier: string) => void;
  className?: string;
}

export const SupplierBadge: React.FC<SupplierBadgeProps> = ({
  supplier,
  onRemove,
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800',
        className
      )}
    >
      <Icon name="user" size="xs" className="mr-1" />
      {supplier}
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(supplier)}
          className="ml-1 h-3 w-3 rounded-full hover:bg-purple-200 focus:outline-none focus:ring-1 focus:ring-purple-500"
          aria-label={`Remove ${supplier}`}
        >
          <Icon name="x" size="xs" />
        </button>
      )}
    </span>
  );
};

// Export types
export type { SupplierFilterProps, SupplierBadgeProps };

