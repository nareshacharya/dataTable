/**
 * Sorting Utility Functions
 * 
 * Utility functions for custom sorting algorithms, multi-column sorting,
 * and data type-specific sorting functions.
 */

import { Ingredient } from '../models/ingredient';
import { formatDate, formatNumber } from './formatters';

// Sort direction
export type SortDirection = 'asc' | 'desc';

// Sort type
export type SortType = 'alphanumeric' | 'numeric' | 'date' | 'boolean' | 'custom';

// Sort configuration
export interface SortConfig {
  direction: SortDirection;
  type: SortType;
  customSortFn?: (a: any, b: any) => number;
  nullHandling?: 'first' | 'last' | 'ignore';
  caseSensitive?: boolean;
  locale?: string;
}

// Multi-column sort configuration
export interface MultiSortConfig {
  sorts: Array<{
    field: string;
    config: SortConfig;
  }>;
  nullHandling?: 'first' | 'last' | 'ignore';
}

// Sort result
export interface SortResult<T = any> {
  sortedData: T[];
  sortInfo: {
    field: string;
    direction: SortDirection;
    type: SortType;
    nullCount: number;
    sortedAt: Date;
  };
}

// Default sort configuration
const defaultSortConfig: SortConfig = {
  direction: 'asc',
  type: 'alphanumeric',
  nullHandling: 'last',
  caseSensitive: false,
  locale: 'en-US',
};

/**
 * Sort data by single field
 */
export function sortData<T = Ingredient>(
  data: T[],
  field: string,
  config: Partial<SortConfig> = {}
): SortResult<T> {
  const sortConfig = { ...defaultSortConfig, ...config };
  const sortedData = [...data];
  
  let nullCount = 0;

  sortedData.sort((a, b) => {
    const aValue = getFieldValue(a, field);
    const bValue = getFieldValue(b, field);

    // Handle null values
    const aIsNull = aValue === null || aValue === undefined;
    const bIsNull = bValue === null || bValue === undefined;

    if (aIsNull && bIsNull) return 0;
    if (aIsNull) {
      nullCount++;
      return sortConfig.nullHandling === 'first' ? -1 : 1;
    }
    if (bIsNull) {
      nullCount++;
      return sortConfig.nullHandling === 'first' ? 1 : -1;
    }

    // Perform comparison
    const comparison = compareValues(aValue, bValue, sortConfig);
    return sortConfig.direction === 'desc' ? -comparison : comparison;
  });

  return {
    sortedData,
    sortInfo: {
      field,
      direction: sortConfig.direction,
      type: sortConfig.type,
      nullCount,
      sortedAt: new Date(),
    },
  };
}

/**
 * Sort data by multiple fields
 */
export function multiSortData<T = Ingredient>(
  data: T[],
  config: MultiSortConfig
): SortResult<T> {
  const sortedData = [...data];
  let totalNullCount = 0;

  sortedData.sort((a, b) => {
    for (const sort of config.sorts) {
      const aValue = getFieldValue(a, sort.field);
      const bValue = getFieldValue(b, sort.field);

      // Handle null values
      const aIsNull = aValue === null || aValue === undefined;
      const bIsNull = bValue === null || bValue === undefined;

      if (aIsNull && bIsNull) continue;
      if (aIsNull) {
        totalNullCount++;
        return sort.config.nullHandling === 'first' ? -1 : 1;
      }
      if (bIsNull) {
        totalNullCount++;
        return sort.config.nullHandling === 'first' ? 1 : -1;
      }

      // Perform comparison
      const comparison = compareValues(aValue, bValue, sort.config);
      if (comparison !== 0) {
        return sort.config.direction === 'desc' ? -comparison : comparison;
      }
    }
    return 0;
  });

  return {
    sortedData,
    sortInfo: {
      field: config.sorts.map(s => s.field).join(', '),
      direction: config.sorts[0]?.config.direction || 'asc',
      type: config.sorts[0]?.config.type || 'alphanumeric',
      nullCount: totalNullCount,
      sortedAt: new Date(),
    },
  };
}

/**
 * Compare values based on sort configuration
 */
function compareValues(a: any, b: any, config: SortConfig): number {
  switch (config.type) {
    case 'alphanumeric':
      return compareAlphanumeric(a, b, config);
    case 'numeric':
      return compareNumeric(a, b);
    case 'date':
      return compareDate(a, b);
    case 'boolean':
      return compareBoolean(a, b);
    case 'custom':
      return config.customSortFn ? config.customSortFn(a, b) : 0;
    default:
      return compareAlphanumeric(a, b, config);
  }
}

/**
 * Compare alphanumeric values
 */
function compareAlphanumeric(a: any, b: any, config: SortConfig): number {
  const aStr = String(a);
  const bStr = String(b);

  if (config.caseSensitive) {
    return aStr.localeCompare(bStr, config.locale);
  } else {
    return aStr.toLowerCase().localeCompare(bStr.toLowerCase(), config.locale);
  }
}

/**
 * Compare numeric values
 */
function compareNumeric(a: any, b: any): number {
  const aNum = Number(a);
  const bNum = Number(b);

  if (isNaN(aNum) && isNaN(bNum)) return 0;
  if (isNaN(aNum)) return 1;
  if (isNaN(bNum)) return -1;

  return aNum - bNum;
}

/**
 * Compare date values
 */
function compareDate(a: any, b: any): number {
  const aDate = new Date(a);
  const bDate = new Date(b);

  if (isNaN(aDate.getTime()) && isNaN(bDate.getTime())) return 0;
  if (isNaN(aDate.getTime())) return 1;
  if (isNaN(bDate.getTime())) return -1;

  return aDate.getTime() - bDate.getTime();
}

/**
 * Compare boolean values
 */
function compareBoolean(a: any, b: any): number {
  const aBool = Boolean(a);
  const bBool = Boolean(b);

  if (aBool === bBool) return 0;
  return aBool ? 1 : -1;
}

/**
 * Get field value from nested object
 */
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

/**
 * Create custom sort function for specific data types
 */
export function createCustomSortFunction<T>(
  field: string,
  type: SortType,
  options: {
    direction?: SortDirection;
    caseSensitive?: boolean;
    locale?: string;
    customComparator?: (a: any, b: any) => number;
  } = {}
): (a: T, b: T) => number {
  const { direction = 'asc', caseSensitive = false, locale = 'en-US', customComparator } = options;

  return (a: T, b: T) => {
    const aValue = getFieldValue(a, field);
    const bValue = getFieldValue(b, field);

    // Handle null values
    if (aValue === null || aValue === undefined) return 1;
    if (bValue === null || bValue === undefined) return -1;

    let comparison = 0;

    if (customComparator) {
      comparison = customComparator(aValue, bValue);
    } else {
      switch (type) {
        case 'alphanumeric':
          comparison = caseSensitive
            ? String(aValue).localeCompare(String(bValue), locale)
            : String(aValue).toLowerCase().localeCompare(String(bValue).toLowerCase(), locale);
          break;
        case 'numeric':
          comparison = Number(aValue) - Number(bValue);
          break;
        case 'date':
          comparison = new Date(aValue).getTime() - new Date(bValue).getTime();
          break;
        case 'boolean':
          comparison = Number(Boolean(aValue)) - Number(Boolean(bValue));
          break;
        default:
          comparison = String(aValue).localeCompare(String(bValue), locale);
      }
    }

    return direction === 'desc' ? -comparison : comparison;
  };
}

/**
 * Sort by multiple criteria with different priorities
 */
export function sortByPriority<T>(
  data: T[],
  criteria: Array<{
    field: string;
    weight: number;
    direction?: SortDirection;
    type?: SortType;
  }>
): T[] {
  return [...data].sort((a, b) => {
    let totalScore = 0;

    for (const criterion of criteria) {
      const aValue = getFieldValue(a, criterion.field);
      const bValue = getFieldValue(b, criterion.field);

      if (aValue === null || aValue === undefined) {
        totalScore += criterion.weight * (criterion.direction === 'desc' ? 1 : -1);
        continue;
      }
      if (bValue === null || bValue === undefined) {
        totalScore += criterion.weight * (criterion.direction === 'desc' ? -1 : 1);
        continue;
      }

      let comparison = 0;
      switch (criterion.type) {
        case 'numeric':
          comparison = Number(aValue) - Number(bValue);
          break;
        case 'date':
          comparison = new Date(aValue).getTime() - new Date(bValue).getTime();
          break;
        case 'boolean':
          comparison = Number(Boolean(aValue)) - Number(Boolean(bValue));
          break;
        default:
          comparison = String(aValue).localeCompare(String(bValue));
      }

      totalScore += comparison * criterion.weight;
    }

    return totalScore;
  });
}

/**
 * Natural sort (handles numbers within strings)
 */
export function naturalSort<T>(
  data: T[],
  field: string,
  direction: SortDirection = 'asc'
): T[] {
  return [...data].sort((a, b) => {
    const aValue = String(getFieldValue(a, field) || '');
    const bValue = String(getFieldValue(b, field) || '');

    const comparison = aValue.localeCompare(bValue, undefined, {
      numeric: true,
      sensitivity: 'base',
    });

    return direction === 'desc' ? -comparison : comparison;
  });
}

/**
 * Sort by frequency (most common first)
 */
export function sortByFrequency<T>(
  data: T[],
  field: string,
  direction: SortDirection = 'desc'
): T[] {
  const frequencyMap = new Map<any, number>();

  // Count frequencies
  data.forEach(item => {
    const value = getFieldValue(item, field);
    frequencyMap.set(value, (frequencyMap.get(value) || 0) + 1);
  });

  // Sort by frequency
  return [...data].sort((a, b) => {
    const aValue = getFieldValue(a, field);
    const bValue = getFieldValue(b, field);
    const aFreq = frequencyMap.get(aValue) || 0;
    const bFreq = frequencyMap.get(bValue) || 0;

    const comparison = aFreq - bFreq;
    return direction === 'desc' ? -comparison : comparison;
  });
}

/**
 * Sort by custom order (predefined sequence)
 */
export function sortByCustomOrder<T>(
  data: T[],
  field: string,
  order: any[],
  direction: SortDirection = 'asc'
): T[] {
  return [...data].sort((a, b) => {
    const aValue = getFieldValue(a, field);
    const bValue = getFieldValue(b, field);
    const aIndex = order.indexOf(aValue);
    const bIndex = order.indexOf(bValue);

    // Items not in order array go to the end
    if (aIndex === -1 && bIndex === -1) return 0;
    if (aIndex === -1) return 1;
    if (bIndex === -1) return -1;

    const comparison = aIndex - bIndex;
    return direction === 'desc' ? -comparison : comparison;
  });
}

/**
 * Sort by distance from a target value
 */
export function sortByDistance<T>(
  data: T[],
  field: string,
  target: number,
  direction: SortDirection = 'asc'
): T[] {
  return [...data].sort((a, b) => {
    const aValue = Number(getFieldValue(a, field)) || 0;
    const bValue = Number(getFieldValue(b, field)) || 0;
    const aDistance = Math.abs(aValue - target);
    const bDistance = Math.abs(bValue - target);

    const comparison = aDistance - bDistance;
    return direction === 'desc' ? -comparison : comparison;
  });
}

/**
 * Sort by similarity to a target string
 */
export function sortBySimilarity<T>(
  data: T[],
  field: string,
  target: string,
  direction: SortDirection = 'desc'
): T[] {
  return [...data].sort((a, b) => {
    const aValue = String(getFieldValue(a, field) || '');
    const bValue = String(getFieldValue(b, field) || '');
    const aSimilarity = calculateSimilarity(aValue, target);
    const bSimilarity = calculateSimilarity(bValue, target);

    const comparison = aSimilarity - bSimilarity;
    return direction === 'desc' ? -comparison : comparison;
  });
}

/**
 * Calculate string similarity (Levenshtein distance)
 */
function calculateSimilarity(str1: string, str2: string): number {
  const matrix = Array(str2.length + 1).fill(null).map(() => Array(str1.length + 1).fill(null));

  for (let i = 0; i <= str1.length; i++) matrix[0][i] = i;
  for (let j = 0; j <= str2.length; j++) matrix[j][0] = j;

  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      matrix[j][i] = Math.min(
        matrix[j][i - 1] + 1, // deletion
        matrix[j - 1][i] + 1, // insertion
        matrix[j - 1][i - 1] + indicator // substitution
      );
    }
  }

  const maxLength = Math.max(str1.length, str2.length);
  return maxLength === 0 ? 1 : (maxLength - matrix[str2.length][str1.length]) / maxLength;
}

/**
 * Get sort statistics
 */
export function getSortStats<T>(data: T[], field: string): {
  totalItems: number;
  nullCount: number;
  uniqueValues: number;
  dataTypes: string[];
  minValue: any;
  maxValue: any;
} {
  const values = data.map(item => getFieldValue(item, field));
  const nonNullValues = values.filter(v => v !== null && v !== undefined);
  const uniqueValues = new Set(nonNullValues);
  
  const dataTypes = new Set(nonNullValues.map(v => typeof v));
  
  let minValue: any = null;
  let maxValue: any = null;

  if (nonNullValues.length > 0) {
    const firstValue = nonNullValues[0];
    if (typeof firstValue === 'number') {
      minValue = Math.min(...nonNullValues as number[]);
      maxValue = Math.max(...nonNullValues as number[]);
    } else if (firstValue instanceof Date) {
      minValue = new Date(Math.min(...(nonNullValues as Date[]).map(d => d.getTime())));
      maxValue = new Date(Math.max(...(nonNullValues as Date[]).map(d => d.getTime())));
    } else {
      const sorted = [...nonNullValues].sort();
      minValue = sorted[0];
      maxValue = sorted[sorted.length - 1];
    }
  }

  return {
    totalItems: data.length,
    nullCount: values.length - nonNullValues.length,
    uniqueValues: uniqueValues.size,
    dataTypes: Array.from(dataTypes),
    minValue,
    maxValue,
  };
}

/**
 * Validate sort configuration
 */
export function validateSortConfig(config: any): boolean {
  return (
    config &&
    typeof config === 'object' &&
    'direction' in config &&
    'type' in config &&
    ['asc', 'desc'].includes(config.direction) &&
    ['alphanumeric', 'numeric', 'date', 'boolean', 'custom'].includes(config.type)
  );
}

/**
 * Create sort configuration from simple parameters
 */
export function createSortConfig(
  direction: SortDirection = 'asc',
  type: SortType = 'alphanumeric',
  options: Partial<SortConfig> = {}
): SortConfig {
  return {
    ...defaultSortConfig,
    direction,
    type,
    ...options,
  };
}

// Export types
export type {
  SortDirection,
  SortType,
  SortConfig,
  MultiSortConfig,
  SortResult,
};

