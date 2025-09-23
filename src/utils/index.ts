/**
 * Utils Index
 * 
 * This file serves as the main utils export point, providing centralized
 * access to all utility functions for easy importing throughout the application.
 */

import { createClassNameBuilder } from './classNames';
import { formatNumber, formatDate, formatCurrency, formatPercentage } from './formatters';
import { validateEmail, validatePassword, validatePhoneNumber, validateUrl, validateNumber, validateText, validateDate } from './validators';
import { DataValidator, createDataValidator, dataValidator } from './dataValidation';
import { DataTransformer, createDataTransformer, dataTransformer } from './dataTransform';
import { 
  ApiUtils, 
  createApiUtils, 
  apiUtils,
  buildUrl,
  serializeParams,
  parseParams,
  createRequestConfig,
  createSuccessResponse,
  createErrorResponse,
  createPaginatedResponse,
  createPagination,
  createRateLimit,
  generateRequestId,
  debounce,
  throttle
} from './apiUtils';

// Class names utilities
export {
  type ClassValue,
  cn,
  conditionalClasses,
  variantClasses,
  sizeClasses,
  stateClasses,
  colorClasses,
  responsiveClasses,
  themeClasses,
  mergeClasses,
  splitClasses,
  removeClasses,
  addClasses,
  toggleClasses,
  ClassNameBuilder,
  createClassNameBuilder,
  classUtils,
  tailwindUtils,
  cssUtils,
} from './classNames';

// Formatters utilities
export {
  type NumberFormatOptions,
  type DateFormatOptions,
  type FileSizeFormatOptions,
  type TextFormatOptions,
  formatNumber,
  formatCurrency,
  formatPercentage,
  formatDate,
  formatRelativeTime,
  formatFileSize,
  formatText,
  formatPhoneNumber,
  formatEmail,
  formatUrl,
  formatAddress,
  formatList,
  formatPlural,
  formatDuration,
  formatTemperature,
} from './formatters';

// Validators utilities
export {
  type ValidationResult,
  type ValidationRule,
  type ValidationOptions,
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateUrl,
  validateNumber,
  validateText,
  validateDate,
  validateFile,
  validateForm,
  sanitizeInput,
  validationUtils,
} from './validators';

// Data validation utilities
export {
  type ValidationResult as DataValidationResult,
  type ValidationError,
  type ValidationWarning,
  type ValidationRule as DataValidationRule,
  DataValidator,
  createDataValidator,
  dataValidator,
} from './dataValidation';

// Data transformation utilities
export {
  type TransformOptions,
  type DataMapping,
  DataTransformer,
  createDataTransformer,
  dataTransformer,
} from './dataTransform';

// API utilities
export {
  type ApiUtilsConfig,
  type RequestMetrics,
  type ApiUtilsOptions,
  ApiUtils,
  createApiUtils,
  apiUtils,
  buildUrl,
  serializeParams,
  parseParams,
  createRequestConfig,
  createSuccessResponse,
  createErrorResponse,
  createPaginatedResponse,
  createPagination,
  createRateLimit,
  generateRequestId,
  debounce,
  throttle,
} from './apiUtils';

// Table utilities
export {
  detectColumnType,
  formatCellValue,
  getCellClasses,
  selectAllRows,
  deselectAllRows,
  toggleRowSelection,
  isRowSelected,
  getSelectedRows,
  createSortFunction,
  createTextFilter,
  createColumnFilter,
  getPageData,
  getTotalPages,
  getPageInfo,
  exportToCSV,
  exportToJSON,
  createTableStateKey,
  validateTableState,
} from './tableUtils';

// Column utilities
export {
  createTextColumn,
  createNumberColumn,
  createCurrencyColumn,
  createPercentageColumn,
  createDateColumn,
  createEmailColumn,
  createBooleanColumn,
  createBadgeColumn,
  createColumnGroup,
  getDefaultColumnGroups,
  getCoreIngredientColumns,
  getExtendedIngredientColumns,
  createColumn,
  validateColumn,
  validateColumns,
  sortColumnsByGroup,
} from './columnUtils';

// Filter utilities
export {
  createTextFilter,
  createNumberFilter,
  createDateFilter,
  createSelectFilter,
  createRangeFilter,
  createMultiSelectFilter,
  createBooleanFilter,
  createCustomFilter,
  validateFilter,
  validateFilters,
  applyFilters,
  clearFilters,
  getActiveFilters,
  getFilterCount,
  createFilterState,
  updateFilterState,
  resetFilterState,
  persistFilterState,
  restoreFilterState,
} from './filterUtils';

// Search utilities
export {
  createSearchIndex,
  searchData,
  highlightSearchResults,
  getSearchSuggestions,
  validateSearchQuery,
  createSearchState,
  updateSearchState,
  resetSearchState,
  persistSearchState,
  restoreSearchState,
} from './searchUtils';

// Sorting utilities
export {
  createSortFunction,
  createMultiSortFunction,
  createCustomSortFunction,
  validateSortConfig,
  validateSortConfigs,
  applySorting,
  clearSorting,
  getSortState,
  createSortState,
  updateSortState,
  resetSortState,
  persistSortState,
  restoreSortState,
} from './sortingUtils';

// Utility factory functions
export const createUtilityFactory = () => {
  return {
    // Class names factory
    createClassNameBuilder: (initialClasses?: string) => {
      return createClassNameBuilder(initialClasses);
    },
    
    // Formatter factory
    createFormatter: (type: 'number' | 'date' | 'currency' | 'percentage', options: any = {}) => {
      switch (type) {
        case 'number':
          return (value: number) => formatNumber(value, options);
        case 'date':
          return (value: Date | string | number) => formatDate(value, options);
        case 'currency':
          return (value: number) => formatCurrency(value, options.currency, options.locale, options);
        case 'percentage':
          return (value: number) => formatPercentage(value, options.locale, options);
        default:
          return (value: any) => value;
      }
    },
    
    // Validator factory
    createValidator: (type: 'email' | 'password' | 'phone' | 'url' | 'number' | 'text' | 'date', options: ValidationOptions = {}) => {
      switch (type) {
        case 'email':
          return (value: string) => validateEmail(value, options);
        case 'password':
          return (value: string) => validatePassword(value, options);
        case 'phone':
          return (value: string) => validatePhoneNumber(value, options);
        case 'url':
          return (value: string) => validateUrl(value, options);
        case 'number':
          return (value: number | string) => validateNumber(value, options);
        case 'text':
          return (value: string) => validateText(value, options);
        case 'date':
          return (value: Date | string) => validateDate(value, options);
        default:
          return (value: any) => ({ isValid: true, errors: [], warnings: [] });
      }
    },
    
    // Data validation factory
    createDataValidator: (rules: any[] = []) => {
      return createDataValidator(rules);
    },
    
    // Data transformation factory
    createDataTransformer: (mappings: any[] = []) => {
      return createDataTransformer(mappings);
    },
    
    // API utilities factory
    createApiUtils: (config: any = {}) => {
      return createApiUtils(config);
    },
    
    // Filter utilities factory
    createFilterUtils: (type: 'text' | 'number' | 'date' | 'select' | 'range' | 'multiSelect' | 'boolean' | 'custom', options: any = {}) => {
      switch (type) {
        case 'text':
          return createTextFilter(options);
        case 'number':
          return createNumberFilter(options);
        case 'date':
          return createDateFilter(options);
        case 'select':
          return createSelectFilter(options);
        case 'range':
          return createRangeFilter(options);
        case 'multiSelect':
          return createMultiSelectFilter(options);
        case 'boolean':
          return createBooleanFilter(options);
        case 'custom':
          return createCustomFilter(options);
        default:
          return createTextFilter(options);
      }
    },
    
    // Search utilities factory
    createSearchUtils: (options: any = {}) => {
      return createSearchIndex(options);
    },
    
    // Sorting utilities factory
    createSortingUtils: (type: 'single' | 'multi' | 'custom', options: any = {}) => {
      switch (type) {
        case 'single':
          return createSortFunction(options);
        case 'multi':
          return createMultiSortFunction(options);
        case 'custom':
          return createCustomSortFunction(options);
        default:
          return createSortFunction(options);
      }
    },
  };
};

// Utility helper functions
export const utilityHelpers = {
  // Deep clone utility
  deepClone: <T>(obj: T): T => {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj.getTime()) as any;
    if (obj instanceof Array) return obj.map(item => utilityHelpers.deepClone(item)) as any;
    if (typeof obj === 'object') {
      const cloned: any = {};
      Object.keys(obj).forEach(key => {
        cloned[key] = utilityHelpers.deepClone((obj as any)[key]);
      });
      return cloned;
    }
    return obj;
  },
  
  // Merge objects utility
  merge: <T extends Record<string, any>>(target: T, ...sources: Partial<T>[]): T => {
    return Object.assign(target, ...sources);
  },
  
  // Pick utility
  pick: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
    const result = {} as Pick<T, K>;
    keys.forEach(key => {
      if (key in obj) {
        result[key] = obj[key];
      }
    });
    return result;
  },
  
  // Omit utility
  omit: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
    const result = { ...obj };
    keys.forEach(key => {
      delete result[key];
    });
    return result;
  },
  
  // Debounce utility
  debounce: <T extends (...args: any[]) => any>(func: T, wait: number): T => {
    let timeout: NodeJS.Timeout;
    return ((...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    }) as T;
  },
  
  // Throttle utility
  throttle: <T extends (...args: any[]) => any>(func: T, limit: number): T => {
    let inThrottle: boolean;
    return ((...args: any[]) => {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }) as T;
  },
  
  // Sleep utility
  sleep: (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
  },
  
  // Random utility
  random: {
    int: (min: number, max: number): number => {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    float: (min: number, max: number): number => {
      return Math.random() * (max - min) + min;
    },
    choice: <T>(array: T[]): T => {
      return array[Math.floor(Math.random() * array.length)];
    },
    shuffle: <T>(array: T[]): T[] => {
      const shuffled = [...array];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    },
  },
  
  // String utilities
  string: {
    capitalize: (str: string): string => {
      return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    },
    camelCase: (str: string): string => {
      return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
        return index === 0 ? word.toLowerCase() : word.toUpperCase();
      }).replace(/\s+/g, '');
    },
    kebabCase: (str: string): string => {
      return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    },
    snakeCase: (str: string): string => {
      return str.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase();
    },
    pascalCase: (str: string): string => {
      return str.replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => {
        return word.toUpperCase();
      }).replace(/\s+/g, '');
    },
  },
  
  // Array utilities
  array: {
    unique: <T>(array: T[]): T[] => {
      return [...new Set(array)];
    },
    chunk: <T>(array: T[], size: number): T[][] => {
      const chunks: T[][] = [];
      for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
      }
      return chunks;
    },
    groupBy: <T, K extends keyof T>(array: T[], key: K): Record<string, T[]> => {
      return array.reduce((groups, item) => {
        const group = String(item[key]);
        groups[group] = groups[group] || [];
        groups[group].push(item);
        return groups;
      }, {} as Record<string, T[]>);
    },
    sortBy: <T>(array: T[], key: keyof T, direction: 'asc' | 'desc' = 'asc'): T[] => {
      return [...array].sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];
        if (aVal < bVal) return direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    },
  },
  
  // Object utilities
  object: {
    isEmpty: (obj: any): boolean => {
      return Object.keys(obj).length === 0;
    },
    has: (obj: any, path: string): boolean => {
      return path.split('.').reduce((current, key) => current?.[key], obj) !== undefined;
    },
    get: (obj: any, path: string, defaultValue?: any): any => {
      return path.split('.').reduce((current, key) => current?.[key], obj) ?? defaultValue;
    },
    set: (obj: any, path: string, value: any): void => {
      const keys = path.split('.');
      const lastKey = keys.pop()!;
      const target = keys.reduce((current, key) => {
        if (!(key in current)) {
          current[key] = {};
        }
        return current[key];
      }, obj);
      target[lastKey] = value;
    },
  },
};

// Utility constants
export const UTILITY_CONSTANTS = {
  // Common patterns
  PATTERNS: {
    EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    PHONE: /^\+?[\d\s\-\(\)]+$/,
    URL: /^https?:\/\/.+/,
    UUID: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    HEX_COLOR: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
    ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
    ALPHA: /^[a-zA-Z]+$/,
    NUMERIC: /^[0-9]+$/,
  },
  
  // Common formats
  FORMATS: {
    DATE: 'YYYY-MM-DD',
    TIME: 'HH:mm:ss',
    DATETIME: 'YYYY-MM-DD HH:mm:ss',
    CURRENCY: 'USD',
    LOCALE: 'en-US',
  },
  
  // Common sizes
  SIZES: {
    FILE: {
      KB: 1024,
      MB: 1024 * 1024,
      GB: 1024 * 1024 * 1024,
    },
    TIME: {
      SECOND: 1000,
      MINUTE: 60 * 1000,
      HOUR: 60 * 60 * 1000,
      DAY: 24 * 60 * 60 * 1000,
    },
  },
  
  // Common limits
  LIMITS: {
    EMAIL_LENGTH: 254,
    PASSWORD_MIN_LENGTH: 8,
    PASSWORD_MAX_LENGTH: 128,
    PHONE_LENGTH: 15,
    URL_LENGTH: 2048,
    TEXT_MAX_LENGTH: 10000,
    FILE_MAX_SIZE: 10 * 1024 * 1024, // 10MB
    SEARCH_MIN_LENGTH: 2,
    SEARCH_MAX_LENGTH: 100,
    FILTER_MAX_COUNT: 10,
    SORT_MAX_COUNT: 5,
  },
};

// Utility validation functions
export const utilityValidation = {
  // Validate utility configuration
  validateConfig: (config: any): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    // Validate formatter config
    if (config.formatter) {
      if (config.formatter.type && !['number', 'date', 'currency', 'percentage'].includes(config.formatter.type)) {
        errors.push('Invalid formatter type');
      }
    }
    
    // Validate validator config
    if (config.validator) {
      if (config.validator.type && !['email', 'password', 'phone', 'url', 'number', 'text', 'date'].includes(config.validator.type)) {
        errors.push('Invalid validator type');
      }
    }
    
    // Validate filter config
    if (config.filter) {
      if (config.filter.type && !['text', 'number', 'date', 'select', 'range', 'multiSelect', 'boolean', 'custom'].includes(config.filter.type)) {
        errors.push('Invalid filter type');
      }
    }
    
    // Validate search config
    if (config.search) {
      if (config.search.type && !['text', 'fuzzy', 'exact', 'regex'].includes(config.search.type)) {
        errors.push('Invalid search type');
      }
    }
    
    // Validate sorting config
    if (config.sorting) {
      if (config.sorting.type && !['single', 'multi', 'custom'].includes(config.sorting.type)) {
        errors.push('Invalid sorting type');
      }
    }
    
    return {
      isValid: errors.length === 0,
      errors,
    };
  },
  
  // Validate utility input
  validateInput: (input: any, type: string): boolean => {
    switch (type) {
      case 'email':
        return UTILITY_CONSTANTS.PATTERNS.EMAIL.test(input);
      case 'phone':
        return UTILITY_CONSTANTS.PATTERNS.PHONE.test(input);
      case 'url':
        return UTILITY_CONSTANTS.PATTERNS.URL.test(input);
      case 'uuid':
        return UTILITY_CONSTANTS.PATTERNS.UUID.test(input);
      case 'hexColor':
        return UTILITY_CONSTANTS.PATTERNS.HEX_COLOR.test(input);
      case 'alphanumeric':
        return UTILITY_CONSTANTS.PATTERNS.ALPHANUMERIC.test(input);
      case 'alpha':
        return UTILITY_CONSTANTS.PATTERNS.ALPHA.test(input);
      case 'numeric':
        return UTILITY_CONSTANTS.PATTERNS.NUMERIC.test(input);
      case 'search':
        return input.length >= UTILITY_CONSTANTS.LIMITS.SEARCH_MIN_LENGTH && input.length <= UTILITY_CONSTANTS.LIMITS.SEARCH_MAX_LENGTH;
      case 'filter':
        return input.length <= UTILITY_CONSTANTS.LIMITS.FILTER_MAX_COUNT;
      case 'sort':
        return input.length <= UTILITY_CONSTANTS.LIMITS.SORT_MAX_COUNT;
      default:
        return true;
    }
  },
};

// Export all utilities and helpers
export {
  createUtilityFactory,
  utilityHelpers,
  UTILITY_CONSTANTS,
  utilityValidation,
};
