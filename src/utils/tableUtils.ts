import { Ingredient } from '../models/ingredient';
import { TableColumnType } from '../models/table';
import { formatCurrency, formatDate, formatNumber, formatPercentage } from './formatters';

/**
 * Utility functions for table operations and data formatting
 */

// Column type detection
export const detectColumnType = (value: any): TableColumnType => {
  if (value === null || value === undefined) {
    return TableColumnType.TEXT;
  }

  if (typeof value === 'boolean') {
    return TableColumnType.BOOLEAN;
  }

  if (typeof value === 'number') {
    // Check if it's a percentage (0-1 range or has % in the original value)
    if (value <= 1 && value >= 0 && value.toString().includes('.')) {
      return TableColumnType.PERCENTAGE;
    }
    return TableColumnType.NUMBER;
  }

  if (value instanceof Date) {
    return TableColumnType.DATE;
  }

  if (typeof value === 'string') {
    // Check for email pattern
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return TableColumnType.EMAIL;
    }

    // Check for URL pattern
    if (/^https?:\/\//.test(value)) {
      return TableColumnType.URL;
    }

    // Check for currency pattern
    if (/^\$[\d,]+\.?\d*$/.test(value) || /^[\d,]+\.?\d*$/.test(value)) {
      return TableColumnType.CURRENCY;
    }

    return TableColumnType.TEXT;
  }

  return TableColumnType.TEXT;
};

// Cell value formatting
export const formatCellValue = (value: any, type: TableColumnType): string => {
  if (value === null || value === undefined) {
    return '—';
  }

  switch (type) {
    case TableColumnType.CURRENCY:
      return formatCurrency(value as number);
    
    case TableColumnType.PERCENTAGE:
      return formatPercentage(value as number);
    
    case TableColumnType.DATE:
      return formatDate(value as Date);
    
    case TableColumnType.NUMBER:
      return formatNumber(value as number);
    
    case TableColumnType.BOOLEAN:
      return value ? 'Yes' : 'No';
    
    case TableColumnType.EMAIL:
    case TableColumnType.URL:
    case TableColumnType.TEXT:
    default:
      return String(value);
  }
};

// Cell CSS classes based on type and value
export const getCellClasses = (value: any, type: TableColumnType): string => {
  const baseClasses = 'px-4 py-3 whitespace-nowrap text-sm';
  
  if (value === null || value === undefined) {
    return `${baseClasses} text-gray-400`;
  }

  switch (type) {
    case TableColumnType.CURRENCY:
      return `${baseClasses} font-medium text-green-600`;
    
    case TableColumnType.PERCENTAGE:
      const percentage = value as number;
      if (percentage >= 0.8) return `${baseClasses} font-medium text-green-600`;
      if (percentage >= 0.6) return `${baseClasses} text-yellow-600`;
      return `${baseClasses} text-red-600`;
    
    case TableColumnType.DATE:
      return `${baseClasses} text-gray-500`;
    
    case TableColumnType.NUMBER:
      return `${baseClasses} font-mono`;
    
    case TableColumnType.EMAIL:
    case TableColumnType.URL:
      return `${baseClasses} text-blue-600 hover:underline cursor-pointer`;
    
    case TableColumnType.BOOLEAN:
      return value 
        ? `${baseClasses} text-green-600` 
        : `${baseClasses} text-red-600`;
    
    case TableColumnType.TEXT:
    default:
      return `${baseClasses} text-gray-900`;
  }
};

// Row selection utilities
export const selectAllRows = (rows: Ingredient[], selectedIds: Set<string>): Set<string> => {
  return new Set(rows.map(row => row.id));
};

export const deselectAllRows = (): Set<string> => {
  return new Set();
};

export const toggleRowSelection = (rowId: string, selectedIds: Set<string>): Set<string> => {
  const newSelection = new Set(selectedIds);
  if (newSelection.has(rowId)) {
    newSelection.delete(rowId);
  } else {
    newSelection.add(rowId);
  }
  return newSelection;
};

export const isRowSelected = (rowId: string, selectedIds: Set<string>): boolean => {
  return selectedIds.has(rowId);
};

export const getSelectedRows = (rows: Ingredient[], selectedIds: Set<string>): Ingredient[] => {
  return rows.filter(row => selectedIds.has(row.id));
};

// Sorting utilities
export const createSortFunction = (key: keyof Ingredient, direction: 'asc' | 'desc') => {
  return (a: Ingredient, b: Ingredient): number => {
    const aValue = a[key];
    const bValue = b[key];

    if (aValue === null || aValue === undefined) return direction === 'asc' ? 1 : -1;
    if (bValue === null || bValue === undefined) return direction === 'asc' ? -1 : 1;

    if (aValue < bValue) return direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return direction === 'asc' ? 1 : -1;
    return 0;
  };
};

// Filtering utilities
export const createTextFilter = (searchTerm: string) => {
  const term = searchTerm.toLowerCase();
  return (ingredient: Ingredient): boolean => {
    return Object.values(ingredient).some(value => {
      if (value === null || value === undefined) return false;
      return String(value).toLowerCase().includes(term);
    });
  };
};

export const createColumnFilter = (columnKey: keyof Ingredient, filterValue: any) => {
  return (ingredient: Ingredient): boolean => {
    const value = ingredient[columnKey];
    
    if (filterValue === null || filterValue === undefined) {
      return value === null || value === undefined;
    }
    
    if (typeof filterValue === 'string') {
      return String(value).toLowerCase().includes(filterValue.toLowerCase());
    }
    
    return value === filterValue;
  };
};

// Pagination utilities
export const getPageData = <T>(data: T[], page: number, pageSize: number): T[] => {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return data.slice(startIndex, endIndex);
};

export const getTotalPages = (totalItems: number, pageSize: number): number => {
  return Math.ceil(totalItems / pageSize);
};

export const getPageInfo = (currentPage: number, pageSize: number, totalItems: number) => {
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const totalPages = getTotalPages(totalItems, pageSize);
  
  return {
    startItem,
    endItem,
    totalItems,
    totalPages,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
  };
};

// Data export utilities
export const exportToCSV = (data: Ingredient[], filename: string = 'ingredients.csv') => {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header as keyof Ingredient];
        if (value === null || value === undefined) return '';
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value;
      }).join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (data: Ingredient[], filename: string = 'ingredients.json') => {
  const jsonContent = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Table state utilities
export const createTableStateKey = (tableId: string, userId?: string): string => {
  return userId ? `table-state-${tableId}-${userId}` : `table-state-${tableId}`;
};

export const validateTableState = (state: any): boolean => {
  if (!state || typeof state !== 'object') return false;
  
  const requiredKeys = ['sorting', 'columnFilters', 'columnVisibility', 'pagination'];
  return requiredKeys.every(key => key in state);
};

// Performance utilities
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};


