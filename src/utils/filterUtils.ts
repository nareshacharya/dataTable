/**
 * Filter Utility Functions
 * 
 * Utility functions for search algorithms, filter matching, data transformation
 * for filtering, and filter state management utilities.
 */

import { Ingredient } from '../models/ingredient';
import { formatDate, formatNumber, formatCurrency } from './formatters';

// Filter matching algorithms
export type FilterAlgorithm = 'exact' | 'contains' | 'fuzzy' | 'regex' | 'custom';

// Filter comparison operators
export type FilterOperator = 
  | 'equals' 
  | 'not_equals' 
  | 'contains' 
  | 'not_contains' 
  | 'starts_with' 
  | 'ends_with' 
  | 'greater_than' 
  | 'less_than' 
  | 'greater_than_or_equal' 
  | 'less_than_or_equal' 
  | 'between' 
  | 'in' 
  | 'not_in' 
  | 'is_null' 
  | 'is_not_null';

// Filter configuration
export interface FilterConfig {
  algorithm?: FilterAlgorithm;
  caseSensitive?: boolean;
  ignoreAccents?: boolean;
  normalizeWhitespace?: boolean;
  customMatcher?: (value: any, filter: any) => boolean;
}

// Filter result
export interface FilterResult<T = any> {
  item: T;
  matches: boolean;
  score: number;
  matchedFields: string[];
  highlights: Record<string, string>;
}

// Default filter configuration
const defaultFilterConfig: FilterConfig = {
  algorithm: 'contains',
  caseSensitive: false,
  ignoreAccents: true,
  normalizeWhitespace: true,
};

/**
 * Apply filter to data using specified algorithm
 */
export function applyFilter<T = Ingredient>(
  data: T[],
  filterValue: any,
  fieldPath: string,
  operator: FilterOperator = 'contains',
  config: FilterConfig = {}
): FilterResult<T>[] {
  const filterConfig = { ...defaultFilterConfig, ...config };
  
  return data.map(item => {
    const fieldValue = getFieldValue(item, fieldPath);
    const matches = evaluateFilter(fieldValue, filterValue, operator, filterConfig);
    
    return {
      item,
      matches,
      score: matches ? calculateMatchScore(fieldValue, filterValue, filterConfig) : 0,
      matchedFields: matches ? [fieldPath] : [],
      highlights: matches ? generateHighlights(fieldValue, filterValue, filterConfig) : {},
    };
  }).filter(result => result.matches);
}

/**
 * Apply multiple filters to data
 */
export function applyMultipleFilters<T = Ingredient>(
  data: T[],
  filters: Array<{
    fieldPath: string;
    value: any;
    operator: FilterOperator;
    config?: FilterConfig;
  }>,
  logic: 'AND' | 'OR' = 'AND'
): FilterResult<T>[] {
  if (filters.length === 0) {
    return data.map(item => ({
      item,
      matches: true,
      score: 1,
      matchedFields: [],
      highlights: {},
    }));
  }

  const results = data.map(item => {
    const filterResults = filters.map(filter => {
      const fieldValue = getFieldValue(item, filter.fieldPath);
      const matches = evaluateFilter(fieldValue, filter.value, filter.operator, filter.config || defaultFilterConfig);
      
      return {
        matches,
        score: matches ? calculateMatchScore(fieldValue, filter.value, filter.config || defaultFilterConfig) : 0,
        field: filter.fieldPath,
        highlights: matches ? generateHighlights(fieldValue, filter.value, filter.config || defaultFilterConfig) : {},
      };
    });

    const overallMatch = logic === 'AND' 
      ? filterResults.every(result => result.matches)
      : filterResults.some(result => result.matches);

    const totalScore = filterResults.reduce((sum, result) => sum + result.score, 0);
    const avgScore = filterResults.length > 0 ? totalScore / filterResults.length : 0;

    const matchedFields = filterResults
      .filter(result => result.matches)
      .map(result => result.field);

    const highlights = filterResults.reduce((acc, result) => {
      return { ...acc, ...result.highlights };
    }, {});

    return {
      item,
      matches: overallMatch,
      score: avgScore,
      matchedFields,
      highlights,
    };
  });

  return results.filter(result => result.matches);
}

/**
 * Evaluate filter condition
 */
export function evaluateFilter(
  value: any,
  filterValue: any,
  operator: FilterOperator,
  config: FilterConfig = defaultFilterConfig
): boolean {
  // Handle null/undefined values
  if (value === null || value === undefined) {
    return operator === 'is_null';
  }
  
  if (filterValue === null || filterValue === undefined) {
    return operator === 'is_not_null';
  }

  // Normalize values
  const normalizedValue = normalizeValue(value, config);
  const normalizedFilterValue = normalizeValue(filterValue, config);

  switch (operator) {
    case 'equals':
      return normalizedValue === normalizedFilterValue;
    
    case 'not_equals':
      return normalizedValue !== normalizedFilterValue;
    
    case 'contains':
      return matchAlgorithm(normalizedValue, normalizedFilterValue, config);
    
    case 'not_contains':
      return !matchAlgorithm(normalizedValue, normalizedFilterValue, config);
    
    case 'starts_with':
      return String(normalizedValue).startsWith(String(normalizedFilterValue));
    
    case 'ends_with':
      return String(normalizedValue).endsWith(String(normalizedFilterValue));
    
    case 'greater_than':
      return Number(normalizedValue) > Number(normalizedFilterValue);
    
    case 'less_than':
      return Number(normalizedValue) < Number(normalizedFilterValue);
    
    case 'greater_than_or_equal':
      return Number(normalizedValue) >= Number(normalizedFilterValue);
    
    case 'less_than_or_equal':
      return Number(normalizedValue) <= Number(normalizedFilterValue);
    
    case 'between':
      if (typeof filterValue === 'object' && filterValue.min !== null && filterValue.max !== null) {
        const numValue = Number(normalizedValue);
        return numValue >= Number(filterValue.min) && numValue <= Number(filterValue.max);
      }
      return false;
    
    case 'in':
      if (Array.isArray(filterValue)) {
        return filterValue.some(fv => normalizeValue(fv, config) === normalizedValue);
      }
      return false;
    
    case 'not_in':
      if (Array.isArray(filterValue)) {
        return !filterValue.some(fv => normalizeValue(fv, config) === normalizedValue);
      }
      return true;
    
    case 'is_null':
      return value === null || value === undefined;
    
    case 'is_not_null':
      return value !== null && value !== undefined;
    
    default:
      return false;
  }
}

/**
 * Match algorithm implementation
 */
function matchAlgorithm(value: any, filterValue: any, config: FilterConfig): boolean {
  const stringValue = String(value);
  const stringFilterValue = String(filterValue);

  switch (config.algorithm) {
    case 'exact':
      return stringValue === stringFilterValue;
    
    case 'contains':
      return stringValue.includes(stringFilterValue);
    
    case 'fuzzy':
      return fuzzyMatch(stringValue, stringFilterValue);
    
    case 'regex':
      try {
        const regex = new RegExp(stringFilterValue, config.caseSensitive ? 'g' : 'gi');
        return regex.test(stringValue);
      } catch {
        return false;
      }
    
    case 'custom':
      return config.customMatcher ? config.customMatcher(value, filterValue) : false;
    
    default:
      return stringValue.includes(stringFilterValue);
  }
}

/**
 * Fuzzy matching algorithm
 */
function fuzzyMatch(text: string, query: string): boolean {
  if (!query) return true;
  if (query.length > text.length) return false;

  let queryIndex = 0;
  for (let i = 0; i < text.length && queryIndex < query.length; i++) {
    if (text[i] === query[queryIndex]) {
      queryIndex++;
    }
  }

  return queryIndex === query.length;
}

/**
 * Normalize value for comparison
 */
function normalizeValue(value: any, config: FilterConfig): any {
  if (value === null || value === undefined) {
    return value;
  }

  let normalized = String(value);

  if (!config.caseSensitive) {
    normalized = normalized.toLowerCase();
  }

  if (config.normalizeWhitespace) {
    normalized = normalized.replace(/\s+/g, ' ').trim();
  }

  if (config.ignoreAccents) {
    normalized = normalized.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  return normalized;
}

/**
 * Calculate match score
 */
function calculateMatchScore(value: any, filterValue: any, config: FilterConfig): number {
  const stringValue = String(value);
  const stringFilterValue = String(filterValue);

  // Exact match gets highest score
  if (stringValue === stringFilterValue) {
    return 1.0;
  }

  // Starts with gets high score
  if (stringValue.startsWith(stringFilterValue)) {
    return 0.8;
  }

  // Contains gets medium score
  if (stringValue.includes(stringFilterValue)) {
    return 0.6;
  }

  // Fuzzy match gets low score
  if (config.algorithm === 'fuzzy' && fuzzyMatch(stringValue, stringFilterValue)) {
    return 0.4;
  }

  return 0;
}

/**
 * Generate highlights for matched text
 */
function generateHighlights(value: any, filterValue: any, config: FilterConfig): Record<string, string> {
  const stringValue = String(value);
  const stringFilterValue = String(filterValue);
  
  if (!stringFilterValue || stringValue === stringFilterValue) {
    return { [stringValue]: stringValue };
  }

  const regex = new RegExp(
    `(${stringFilterValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`,
    config.caseSensitive ? 'g' : 'gi'
  );

  const highlighted = stringValue.replace(regex, '<mark class="bg-yellow-200 px-1 rounded">$1</mark>');
  
  return { [stringValue]: highlighted };
}

/**
 * Get field value from nested object
 */
export function getFieldValue<T>(item: T, fieldPath: string): any {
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

/**
 * Set field value in nested object
 */
export function setFieldValue<T>(item: T, fieldPath: string, value: any): T {
  const keys = fieldPath.split('.');
  const result = { ...item } as any;
  let current = result;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    if (!(key in current) || typeof current[key] !== 'object') {
      current[key] = {};
    }
    current = current[key];
  }

  current[keys[keys.length - 1]] = value;
  return result;
}

/**
 * Extract unique values from data for filter options
 */
export function extractFilterOptions<T>(
  data: T[],
  fieldPath: string,
  options: {
    maxOptions?: number;
    sortBy?: 'count' | 'alphabetical';
    includeNull?: boolean;
  } = {}
): Array<{ value: any; label: string; count: number }> {
  const { maxOptions = 100, sortBy = 'count', includeNull = false } = options;
  
  const valueMap = new Map<any, number>();

  data.forEach(item => {
    const value = getFieldValue(item, fieldPath);
    if (value !== null && value !== undefined) {
      valueMap.set(value, (valueMap.get(value) || 0) + 1);
    } else if (includeNull) {
      valueMap.set(null, (valueMap.get(null) || 0) + 1);
    }
  });

  const optionsArray = Array.from(valueMap.entries())
    .map(([value, count]) => ({
      value,
      label: formatFilterValue(value),
      count,
    }));

  // Sort options
  if (sortBy === 'count') {
    optionsArray.sort((a, b) => b.count - a.count);
  } else {
    optionsArray.sort((a, b) => a.label.localeCompare(b.label));
  }

  return optionsArray.slice(0, maxOptions);
}

/**
 * Format filter value for display
 */
export function formatFilterValue(value: any): string {
  if (value === null || value === undefined) {
    return 'All';
  }

  if (typeof value === 'boolean') {
    return value ? 'Yes' : 'No';
  }

  if (value instanceof Date) {
    return formatDate(value);
  }

  if (typeof value === 'number') {
    return formatNumber(value);
  }

  if (typeof value === 'object') {
    if (value.min !== undefined && value.max !== undefined) {
      const min = value.min !== null ? value.min : '∞';
      const max = value.max !== null ? value.max : '∞';
      return `${min} - ${max}`;
    }
    return JSON.stringify(value);
  }

  return String(value);
}

/**
 * Validate filter configuration
 */
export function validateFilterConfig(config: any): boolean {
  return (
    config &&
    typeof config === 'object' &&
    'fieldPath' in config &&
    'operator' in config &&
    'value' in config
  );
}

/**
 * Create filter from simple criteria
 */
export function createFilter(
  fieldPath: string,
  value: any,
  operator: FilterOperator = 'contains',
  config?: FilterConfig
) {
  return {
    fieldPath,
    value,
    operator,
    config: config || defaultFilterConfig,
  };
}

/**
 * Combine filter results
 */
export function combineFilterResults<T>(
  results: FilterResult<T>[][],
  logic: 'AND' | 'OR' = 'AND'
): FilterResult<T>[] {
  if (results.length === 0) return [];
  if (results.length === 1) return results[0];

  const itemMap = new Map<string, FilterResult<T>>();

  results.forEach(resultSet => {
    resultSet.forEach(result => {
      const key = JSON.stringify(result.item);
      const existing = itemMap.get(key);

      if (existing) {
        if (logic === 'AND') {
          existing.matches = existing.matches && result.matches;
          existing.score = Math.min(existing.score, result.score);
        } else {
          existing.matches = existing.matches || result.matches;
          existing.score = Math.max(existing.score, result.score);
        }
        existing.matchedFields = [...new Set([...existing.matchedFields, ...result.matchedFields])];
        existing.highlights = { ...existing.highlights, ...result.highlights };
      } else {
        itemMap.set(key, { ...result });
      }
    });
  });

  return Array.from(itemMap.values()).filter(result => result.matches);
}

/**
 * Get filter statistics
 */
export function getFilterStats<T>(data: T[], filteredData: T[]) {
  return {
    total: data.length,
    filtered: filteredData.length,
    percentage: data.length > 0 ? (filteredData.length / data.length) * 100 : 0,
    hidden: data.length - filteredData.length,
    reduction: data.length > 0 ? ((data.length - filteredData.length) / data.length) * 100 : 0,
  };
}

/**
 * Export filter configuration
 */
export function exportFilterConfig(filters: any[]): string {
  const config = {
    filters,
    exportedAt: new Date().toISOString(),
    version: '1.0.0',
  };

  return JSON.stringify(config, null, 2);
}

/**
 * Import filter configuration
 */
export function importFilterConfig(configString: string): any[] {
  try {
    const config = JSON.parse(configString);
    return config.filters || [];
  } catch {
    throw new Error('Invalid filter configuration');
  }
}

// Export types
export type {
  FilterAlgorithm,
  FilterOperator,
  FilterConfig,
  FilterResult,
};

