/**
 * Models Index
 * 
 * This file serves as the main models export point, providing centralized
 * access to all model interfaces and types for easy importing throughout
 * the application.
 */

import type { Ingredient } from './ingredient';
import type { User } from './user';
import type { AdvancedTableColumn, AdvancedTableConfig } from './table';

// Ingredient models
export {
  type BaseIngredient,
  type PhysicalProperties,
  type ChemicalProperties,
  type SensoryProperties,
  type CommercialProperties,
  type SupplierInfo,
  type UsageProperties,
  type RegulatoryInfo,
  type QualityControl,
  type EnvironmentalImpact,
  type ResearchData,
  type AnalyticsData,
  type IngredientHierarchy,
  type Ingredient,
  type SubIngredient,
  type IngredientCategory,
  type IngredientSearchCriteria,
  type IngredientSearchResult,
  type IngredientComparison,
  type IngredientBatch,
  type IngredientUsage,
} from './ingredient';

// Table models
export {
  type AdvancedTableColumn,
  type AdvancedTableConfig,
  type AdvancedTableState,
  type SortingState,
  type ColumnFiltersState,
  type PaginationState,
  type RowSelectionState,
  type VisibilityState,
  type ColumnSizingState,
  type ColumnPinningState,
  type GroupingState,
  type ExpandedState,
  type TableInstance,
  type TableAction,
  type TableReducer,
  type TableContext,
  type ColumnGroup,
  type TableToolbarConfig,
  type TableExportConfig,
  type TableImportConfig,
  type TableValidationRule,
  type TablePerformanceMetrics,
  type TableAccessibilityConfig,
  type AdvancedTableProps,
} from './table';

// User models
export {
  type BaseUser,
  type UserRole,
  type UserStatus,
  type UserPreferences,
  type ColumnPreferences,
  type TableViewPreferences,
  type UserFavorite,
  type UserSearchHistory,
  type UserActivity,
  type UserSession,
  type UserDashboard,
  type UserWorkspace,
  type UserCollaboration,
  type UserDataPreferences,
  type UserAccessibility,
  type User,
  type UserProfileUpdate,
  type UserPreferenceUpdate,
  type UserPreferenceValidation,
  type UserPreferenceMigration,
  type UserPreferenceExport,
  type UserPreferenceImport,
  type UserPreferenceAnalytics,
} from './user';

// API models
export {
  type HttpMethod,
  type HttpStatusCode,
  type ApiResponseStatus,
  type BaseApiResponse,
  type ApiError,
  type ApiWarning,
  type ApiMeta,
  type ApiPagination,
  type ApiRateLimit,
  type ApiSuccessResponse,
  type ApiErrorResponse,
  type ApiPaginatedResponse,
  type ApiRequestConfig,
  type ApiRequestOptions,
  type ApiClientConfig,
  type ApiInterceptor,
  type ApiCacheEntry,
  type ApiService,
  type ApiEndpoint,
  type ApiParameter,
  type ApiRequestBody,
  type ApiResponseDefinition,
  type ApiDocumentation,
  type ApiValidationError,
  type ApiAuthentication,
  type ApiBatchRequest,
  type ApiBatchResponse,
  type ApiWebhook,
  type ApiWebhookPayload,
  type ApiHealthCheck,
  type ApiMetrics,
  type ApiAuditLog,
  type ApiFeatureFlag,
  type ApiConfiguration,
} from './api';

// Model factory functions
export const createModelFactory = () => {
  return {
    // Ingredient factory functions
    createIngredient: (data: Partial<Ingredient>): Ingredient => ({
      id: '',
      name: '',
      description: '',
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: '',
      updatedBy: '',
      physical: {},
      chemical: {},
      sensory: {},
      commercial: {},
      suppliers: [],
      usage: {},
      regulatory: {},
      qualityControl: {},
      environmental: {},
      research: {},
      analytics: {},
      hierarchy: {},
      tags: [],
      notes: '',
      status: 'active',
      version: '1.0.0',
      lastReviewed: new Date(),
      reviewedBy: '',
      ...data,
    }),
    
    // User factory functions
    createUser: (data: Partial<User>): User => ({
      id: '',
      username: '',
      email: '',
      role: 'user',
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: { variant: 'light' },
        language: 'en',
        timezone: 'UTC',
        dateFormat: 'MM/DD/YYYY',
        timeFormat: '12h',
        numberFormat: {
          decimalSeparator: '.',
          thousandsSeparator: ',',
          currency: 'USD',
        },
        ui: {
          compactMode: false,
          showTooltips: true,
          showAnimations: true,
          sidebarCollapsed: false,
          sidebarPosition: 'left',
          density: 'comfortable',
        },
        notifications: {
          email: true,
          push: true,
          inApp: true,
          sound: true,
          frequency: 'immediate',
          types: {
            systemUpdates: true,
            dataChanges: true,
            collaboration: true,
            errors: true,
          },
        },
        privacy: {
          shareUsageData: false,
          shareErrorReports: true,
          allowAnalytics: false,
          allowCookies: true,
        },
      },
      columnPreferences: [],
      tableViews: [],
      favorites: [],
      searchHistory: [],
      activities: [],
      sessions: [],
      dashboards: [],
      workspaces: [],
      collaboration: {
        userId: '',
        sharing: {
          allowSharing: false,
          defaultVisibility: 'private',
          requireApproval: true,
        },
        notifications: {
          mentions: true,
          comments: true,
          changes: true,
          invitations: true,
        },
        permissions: {
          canCreateTables: true,
          canEditTables: true,
          canDeleteTables: false,
          canShareTables: false,
          canExportData: true,
          canImportData: false,
        },
      },
      dataPreferences: {
        userId: '',
        export: {
          defaultFormat: 'csv',
          includeMetadata: true,
          includeFilters: true,
          includeSorting: true,
          compressionEnabled: false,
        },
        import: {
          defaultFormat: 'csv',
          validateData: true,
          createBackup: true,
          overwriteExisting: false,
          notifyOnCompletion: true,
        },
        backup: {
          autoBackup: false,
          backupFrequency: 'weekly',
          retentionDays: 30,
          includeSettings: true,
          includeData: true,
        },
      },
      accessibility: {
        userId: '',
        visual: {
          highContrast: false,
          reducedMotion: false,
          largeText: false,
          colorBlindSupport: false,
        },
        motor: {
          keyboardNavigation: true,
          voiceControl: false,
          gestureControl: false,
          switchControl: false,
        },
        cognitive: {
          simplifiedUI: false,
          focusIndicators: true,
          errorPrevention: true,
          clearLabels: true,
        },
        auditory: {
          visualAlerts: true,
          captions: false,
          audioDescriptions: false,
        },
      },
      lastPreferencesUpdate: new Date(),
      preferencesVersion: '1.0.0',
      ...data,
    }),
    
    // Table factory functions
    createTableColumn: <T = any>(data: Partial<AdvancedTableColumn<T>>): AdvancedTableColumn<T> => ({
      id: '',
      header: '',
      sortable: true,
      filterable: true,
      resizable: true,
      reorderable: true,
      hideable: true,
      pinned: false,
      width: 150,
      minWidth: 50,
      maxWidth: 500,
      size: 150,
      groupable: false,
      filterFn: 'includes',
      sortingFn: 'alphanumeric',
      required: false,
      className: '',
      headerClassName: '',
      cellClassName: '',
      meta: {},
      ...data,
    }),
    
    createTableConfig: <T = any>(data: Partial<AdvancedTableConfig<T>>): AdvancedTableConfig<T> => ({
      enableSorting: true,
      enableFiltering: true,
      enablePagination: true,
      enableSelection: true,
      enableVirtualization: false,
      enableColumnResizing: true,
      enableColumnReordering: true,
      enableRowGrouping: false,
      enableColumnGrouping: false,
      enableInlineEditing: false,
      enableBulkOperations: false,
      pageSize: 25,
      pageSizeOptions: [10, 25, 50, 100],
      showPageSizeSelector: true,
      selectionMode: 'multiple',
      selectAllMode: 'page',
      virtualScrolling: false,
      virtualScrollingThreshold: 1000,
      enableCaching: true,
      cacheSize: 1000,
      enableLazyLoading: false,
      showHeader: true,
      showFooter: false,
      showBorders: true,
      showStripes: true,
      showHover: true,
      className: '',
      headerClassName: '',
      bodyClassName: '',
      footerClassName: '',
      rowClassName: '',
      ariaLabel: 'Data table',
      role: 'table',
      meta: {},
      ...data,
    }),
  };
};

// Model validation functions
export const validateModel = {
  ingredient: (ingredient: Partial<Ingredient>): string[] => {
    const errors: string[] = [];
    
    if (!ingredient.name) {
      errors.push('Name is required');
    }
    
    if (!ingredient.id) {
      errors.push('ID is required');
    }
    
    return errors;
  },
  
  user: (user: Partial<User>): string[] => {
    const errors: string[] = [];
    
    if (!user.username) {
      errors.push('Username is required');
    }
    
    if (!user.email) {
      errors.push('Email is required');
    }
    
    if (!user.role) {
      errors.push('Role is required');
    }
    
    return errors;
  },
  
  tableColumn: <T = any>(column: Partial<AdvancedTableColumn<T>>): string[] => {
    const errors: string[] = [];
    
    if (!column.id) {
      errors.push('Column ID is required');
    }
    
    if (!column.header) {
      errors.push('Column header is required');
    }
    
    return errors;
  },
};

// Model utility functions
export const modelUtils = {
  // Deep clone utility
  deepClone: <T>(obj: T): T => {
    return JSON.parse(JSON.stringify(obj));
  },
  
  // Merge objects utility
  merge: <T>(target: T, source: Partial<T>): T => {
    return { ...target, ...source };
  },
  
  // Check if object is empty
  isEmpty: (obj: any): boolean => {
    return Object.keys(obj).length === 0;
  },
  
  // Get nested property value
  getNestedValue: (obj: any, path: string): any => {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  },
  
  // Set nested property value
  setNestedValue: (obj: any, path: string, value: any): void => {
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
};
