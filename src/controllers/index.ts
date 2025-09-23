/**
 * Controllers Index
 * 
 * This file serves as the main controllers export point, providing centralized
 * access to all controller hooks and utilities for easy importing throughout
 * the application.
 */

import type { StorageOptions } from './useLocalStorage';

// Filter controller imports
import {
  useGlobalSearch,
  useMultiFilter,
  useColumnFilters,
  useSorting,
  useFilterState,
  type SearchConfig,
  type SearchResult,
  type SearchHistoryItem,
  type GlobalSearchState,
} from './filters';

// Theme controller exports
export {
  type ThemeContextType,
  type ThemeProviderProps,
  ThemeProvider,
  useTheme,
  useThemeToggle,
  useThemeColor,
  useThemeTypography,
  useThemeSpacing,
  useThemePersistence,
  useSystemTheme,
  useThemeAnimation,
} from './useTheme';

// Configuration controller exports
export {
  type ConfigContextType,
  type ConfigProviderProps,
  ConfigProvider,
  useConfig,
  useFeatureFlag,
  useFeatureFlags,
  useEnvironment,
  useConfigPersistence,
  useConfigValidation,
  useConfigAnalytics,
} from './useConfig';

// Local storage controller exports
export {
  type StorageItem,
  type StorageOptions,
  StorageError,
  useLocalStorage,
  useStorageManager,
  useStoragePersistence,
  storageValidation,
} from './useLocalStorage';

// Localization controller exports
export {
  type LocalizationContextType,
  type LocalizationProviderProps,
} from '../localization/types';
export { useLocalization, createLocalizationHook } from './useLocalization';

// Table controller exports
export {
  useTable,
  useColumns,
  useTableData,
  useTableState,
  type UseTableOptions,
  type UseTableReturn,
  type UseColumnsOptions,
  type UseColumnsReturn,
  type UseTableDataOptions,
  type UseTableDataReturn,
  type UseTableStateOptions,
  type UseTableStateReturn,
} from './table';

// Filter controller exports
export {
  useGlobalSearch,
  useMultiFilter,
  useColumnFilters,
  useSorting,
  useFilterState,
  type SearchConfig,
  type SearchResult,
  type SearchHistoryItem,
  type GlobalSearchState,
  type FilterType,
  type FilterOperator,
  type FilterDefinition,
  type FilterGroup,
  type MultiFilterState,
  type FilterPreset,
  type FilterResult,
  type ColumnFilterType,
  type ColumnFilterConfig,
  type ColumnFilterState,
  type ColumnFilterResult,
  type SortDirection,
  type SortType,
  type CustomSortFunction,
  type SortConfig,
  type MultiSortState,
  type SortingControllerState,
  type FilterStateType,
  type FilterStateSnapshot,
  type FilterStateManagerOptions,
  type CombinedFilterState,
} from './filters';

// Controller factory functions
export const createControllerFactory = () => {
  return {
    // Theme controller factory
    createThemeController: (defaultVariant: 'light' | 'dark' = 'light') => ({
      defaultVariant,
      storageKey: 'theme-preference',
      enableSystemTheme: true,
      enablePersistence: true,
    }),
    
    // Configuration controller factory
    createConfigController: (defaultEnvironment: 'development' | 'production' | 'default' = 'default') => ({
      defaultEnvironment,
      storageKey: 'app-config',
      enablePersistence: true,
      enableRuntimeUpdates: true,
    }),
    
    // Storage controller factory
    createStorageController: (key: string, options: StorageOptions = {}) => ({
      key,
      options: {
        version: '1.0.0',
        expiresIn: undefined,
        compress: false,
        encrypt: false,
        validate: undefined,
        ...options,
      },
    }),
    
    // Localization controller factory
    createLocalizationController: (defaultLanguage: string = 'en') => ({
      defaultLanguage,
      storageKey: 'language-preference',
      enablePersistence: true,
      enableRuntimeUpdates: true,
      enableAnalytics: true,
    }),
  };
};

// Controller utility functions
export const controllerUtils = {
  // Initialize all controllers
  initializeControllers: (config: {
    theme?: {
      defaultVariant?: 'light' | 'dark';
      storageKey?: string;
      enableSystemTheme?: boolean;
      enablePersistence?: boolean;
    };
    config?: {
      defaultEnvironment?: 'development' | 'production' | 'default';
      storageKey?: string;
      enablePersistence?: boolean;
      enableRuntimeUpdates?: boolean;
    };
    storage?: {
      key: string;
      options?: StorageOptions;
    };
    localization?: {
      defaultLanguage?: string;
      storageKey?: string;
      enablePersistence?: boolean;
      enableRuntimeUpdates?: boolean;
      enableAnalytics?: boolean;
    };
  }) => {
    return {
      theme: config.theme || {
        defaultVariant: 'light',
        storageKey: 'theme-preference',
        enableSystemTheme: true,
        enablePersistence: true,
      },
      config: config.config || {
        defaultEnvironment: 'default',
        storageKey: 'app-config',
        enablePersistence: true,
        enableRuntimeUpdates: true,
      },
      storage: config.storage || {
        key: 'app-storage',
        options: {
          version: '1.0.0',
          expiresIn: undefined,
          compress: false,
          encrypt: false,
          validate: undefined,
        },
      },
      localization: config.localization || {
        defaultLanguage: 'en',
        storageKey: 'language-preference',
        enablePersistence: true,
        enableRuntimeUpdates: true,
        enableAnalytics: true,
      },
    };
  },
  
  // Validate controller configuration
  validateControllerConfig: (config: any): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    // Validate theme config
    if (config.theme) {
      if (config.theme.defaultVariant && !['light', 'dark'].includes(config.theme.defaultVariant)) {
        errors.push('Invalid theme defaultVariant');
      }
      if (config.theme.storageKey && typeof config.theme.storageKey !== 'string') {
        errors.push('Theme storageKey must be a string');
      }
    }
    
    // Validate config config
    if (config.config) {
      if (config.config.defaultEnvironment && !['development', 'production', 'default'].includes(config.config.defaultEnvironment)) {
        errors.push('Invalid config defaultEnvironment');
      }
      if (config.config.storageKey && typeof config.config.storageKey !== 'string') {
        errors.push('Config storageKey must be a string');
      }
    }
    
    // Validate storage config
    if (config.storage) {
      if (!config.storage.key || typeof config.storage.key !== 'string') {
        errors.push('Storage key is required and must be a string');
      }
      if (config.storage.options) {
        if (config.storage.options.version && typeof config.storage.options.version !== 'string') {
          errors.push('Storage version must be a string');
        }
        if (config.storage.options.expiresIn && typeof config.storage.options.expiresIn !== 'number') {
          errors.push('Storage expiresIn must be a number');
        }
      }
    }
    
    // Validate localization config
    if (config.localization) {
      if (config.localization.defaultLanguage && typeof config.localization.defaultLanguage !== 'string') {
        errors.push('Localization defaultLanguage must be a string');
      }
      if (config.localization.storageKey && typeof config.localization.storageKey !== 'string') {
        errors.push('Localization storageKey must be a string');
      }
      if (typeof config.localization.enablePersistence !== 'boolean') {
        errors.push('Localization enablePersistence must be a boolean');
      }
      if (typeof config.localization.enableRuntimeUpdates !== 'boolean') {
        errors.push('Localization enableRuntimeUpdates must be a boolean');
      }
      if (typeof config.localization.enableAnalytics !== 'boolean') {
        errors.push('Localization enableAnalytics must be a boolean');
      }
    }
    
    return {
      isValid: errors.length === 0,
      errors,
    };
  },
  
  // Get controller status
  getControllerStatus: () => {
    const status = {
      theme: {
        available: typeof window !== 'undefined',
        localStorage: typeof window !== 'undefined' && 'localStorage' in window,
        systemTheme: typeof window !== 'undefined' && 'matchMedia' in window,
      },
      config: {
        available: typeof window !== 'undefined',
        localStorage: typeof window !== 'undefined' && 'localStorage' in window,
      },
      storage: {
        available: typeof window !== 'undefined',
        localStorage: typeof window !== 'undefined' && 'localStorage' in window,
        quota: typeof window !== 'undefined' && 'localStorage' in window,
      },
      localization: {
        available: typeof window !== 'undefined',
        localStorage: typeof window !== 'undefined' && 'localStorage' in window,
        navigator: typeof window !== 'undefined' && 'navigator' in window,
      },
    };
    
    return status;
  },
  
    // Check controller dependencies
    checkControllerDependencies: () => {
      const dependencies = {
        theme: {
          localStorage: typeof window !== 'undefined' && 'localStorage' in window,
          matchMedia: typeof window !== 'undefined' && 'matchMedia' in window,
        },
        config: {
          localStorage: typeof window !== 'undefined' && 'localStorage' in window,
        },
        storage: {
          localStorage: typeof window !== 'undefined' && 'localStorage' in window,
          json: typeof JSON !== 'undefined',
        },
        localization: {
          localStorage: typeof window !== 'undefined' && 'localStorage' in window,
          navigator: typeof window !== 'undefined' && 'navigator' in window,
          json: typeof JSON !== 'undefined',
        },
      };
      
      return dependencies;
    },
};

// Controller constants
export const CONTROLLER_CONSTANTS = {
  // Default configuration
  DEFAULT_CONFIG: {
    theme: {
      defaultVariant: 'light' as const,
      storageKey: 'theme-preference',
      enableSystemTheme: true,
      enablePersistence: true,
    },
    config: {
      defaultEnvironment: 'default' as const,
      storageKey: 'app-config',
      enablePersistence: true,
      enableRuntimeUpdates: true,
    },
    storage: {
      key: 'app-storage',
      options: {
        version: '1.0.0',
        expiresIn: undefined,
        compress: false,
        encrypt: false,
        validate: undefined,
      },
    },
    localization: {
      defaultLanguage: 'en',
      storageKey: 'language-preference',
      enablePersistence: true,
      enableRuntimeUpdates: true,
      enableAnalytics: true,
    },
  },
  
  // Storage limits
  STORAGE_LIMITS: {
    maxKeyLength: 100,
    maxValueLength: 1024 * 1024, // 1MB
    maxTotalSize: 5 * 1024 * 1024, // 5MB
    maxExpirationTime: 365 * 24 * 60 * 60 * 1000, // 1 year
  },
  
  // Version information
  VERSION: {
    theme: '1.0.0',
    config: '1.0.0',
    storage: '1.0.0',
    localization: '1.0.0',
  },
  
  // Error messages
  ERROR_MESSAGES: {
    theme: {
      PROVIDER_REQUIRED: 'useTheme must be used within a ThemeProvider',
      INVALID_VARIANT: 'Invalid theme variant',
      STORAGE_ERROR: 'Failed to access theme storage',
    },
    config: {
      PROVIDER_REQUIRED: 'useConfig must be used within a ConfigProvider',
      INVALID_ENVIRONMENT: 'Invalid environment',
      STORAGE_ERROR: 'Failed to access config storage',
    },
    storage: {
      QUOTA_EXCEEDED: 'Storage quota exceeded',
      INVALID_DATA: 'Invalid data format',
      EXPIRED: 'Data has expired',
      VERSION_MISMATCH: 'Version mismatch',
      UNKNOWN: 'Unknown storage error',
    },
    localization: {
      PROVIDER_REQUIRED: 'useLocalization must be used within a LocalizationProvider',
      INVALID_LANGUAGE: 'Invalid language code',
      STORAGE_ERROR: 'Failed to access localization storage',
      TRANSLATION_NOT_FOUND: 'Translation not found',
      LANGUAGE_NOT_SUPPORTED: 'Language not supported',
    },
  },
};

// Controller validation functions
export const controllerValidation = {
  // Validate theme controller
  validateThemeController: (config: any): string[] => {
    const errors: string[] = [];
    
    if (config.defaultVariant && !['light', 'dark'].includes(config.defaultVariant)) {
      errors.push('Invalid defaultVariant');
    }
    
    if (config.storageKey && typeof config.storageKey !== 'string') {
      errors.push('StorageKey must be a string');
    }
    
    if (typeof config.enableSystemTheme !== 'boolean') {
      errors.push('enableSystemTheme must be a boolean');
    }
    
    if (typeof config.enablePersistence !== 'boolean') {
      errors.push('enablePersistence must be a boolean');
    }
    
    return errors;
  },
  
  // Validate config controller
  validateConfigController: (config: any): string[] => {
    const errors: string[] = [];
    
    if (config.defaultEnvironment && !['development', 'production', 'default'].includes(config.defaultEnvironment)) {
      errors.push('Invalid defaultEnvironment');
    }
    
    if (config.storageKey && typeof config.storageKey !== 'string') {
      errors.push('StorageKey must be a string');
    }
    
    if (typeof config.enablePersistence !== 'boolean') {
      errors.push('enablePersistence must be a boolean');
    }
    
    if (typeof config.enableRuntimeUpdates !== 'boolean') {
      errors.push('enableRuntimeUpdates must be a boolean');
    }
    
    return errors;
  },
  
  // Validate storage controller
  validateStorageController: (config: any): string[] => {
    const errors: string[] = [];
    
    if (!config.key || typeof config.key !== 'string') {
      errors.push('Key is required and must be a string');
    }
    
    if (config.options) {
      if (config.options.version && typeof config.options.version !== 'string') {
        errors.push('Version must be a string');
      }
      
      if (config.options.expiresIn && typeof config.options.expiresIn !== 'number') {
        errors.push('expiresIn must be a number');
      }
      
      if (typeof config.options.compress !== 'boolean') {
        errors.push('compress must be a boolean');
      }
      
      if (typeof config.options.encrypt !== 'boolean') {
        errors.push('encrypt must be a boolean');
      }
    }
    
    return errors;
  },
  
  // Validate localization controller
  validateLocalizationController: (config: any): string[] => {
    const errors: string[] = [];
    
    if (config.defaultLanguage && typeof config.defaultLanguage !== 'string') {
      errors.push('defaultLanguage must be a string');
    }
    
    if (config.storageKey && typeof config.storageKey !== 'string') {
      errors.push('storageKey must be a string');
    }
    
    if (typeof config.enablePersistence !== 'boolean') {
      errors.push('enablePersistence must be a boolean');
    }
    
    if (typeof config.enableRuntimeUpdates !== 'boolean') {
      errors.push('enableRuntimeUpdates must be a boolean');
    }
    
    if (typeof config.enableAnalytics !== 'boolean') {
      errors.push('enableAnalytics must be a boolean');
    }
    
    return errors;
  },
};

// Export all controllers and utilities
export {
  createControllerFactory,
  controllerUtils,
  CONTROLLER_CONSTANTS,
  controllerValidation,
};
