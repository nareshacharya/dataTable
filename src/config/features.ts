/**
 * Feature Configuration System
 * 
 * This file defines all available features and their configuration options.
 * Features can be enabled/disabled through this centralized configuration
 * without requiring UI controls or runtime changes.
 */

export interface FeatureConfig {
  enabled: boolean;
  options?: Record<string, any>;
}

export interface TableFeatures {
  // Core table functionality
  sorting: FeatureConfig;
  filtering: FeatureConfig;
  pagination: FeatureConfig;
  selection: FeatureConfig;
  
  // Advanced features
  comparison: FeatureConfig;
  export: FeatureConfig;
  import: FeatureConfig;
  search: FeatureConfig;
  
  // UI enhancements
  columnResizing: FeatureConfig;
  columnReordering: FeatureConfig;
  rowGrouping: FeatureConfig;
  columnGrouping: FeatureConfig;
  
  // Data operations
  inlineEditing: FeatureConfig;
  bulkOperations: FeatureConfig;
  dataValidation: FeatureConfig;
  
  // Performance features
  virtualization: FeatureConfig;
  lazyLoading: FeatureConfig;
  caching: FeatureConfig;
  
  // Column display
  showExtendedColumns: boolean;
  
  // New filtering and search features
  globalSearch: FeatureConfig;
  multiFilter: FeatureConfig;
  columnFilters: FeatureConfig;
  filterPresets: FeatureConfig;
  activeFilters: FeatureConfig;
  filterStatePersistence: FeatureConfig;
}

export interface IngredientFeatures {
  // Ingredient management
  ingredientCreation: FeatureConfig;
  ingredientEditing: FeatureConfig;
  ingredientDeletion: FeatureConfig;
  
  // Hierarchical support
  subIngredients: FeatureConfig;
  ingredientCategories: FeatureConfig;
  supplierManagement: FeatureConfig;
  
  // Advanced ingredient features
  ingredientComparison: FeatureConfig;
  batchOperations: FeatureConfig;
  ingredientHistory: FeatureConfig;
  
  // Data validation
  ingredientValidation: FeatureConfig;
  duplicateDetection: FeatureConfig;
  dataIntegrity: FeatureConfig;
}

export interface UserFeatures {
  // User preferences
  userPreferences: FeatureConfig;
  favorites: FeatureConfig;
  customViews: FeatureConfig;
  
  // Personalization
  columnPreferences: FeatureConfig;
  layoutCustomization: FeatureConfig;
  themeSelection: FeatureConfig;
  
  // Collaboration
  sharing: FeatureConfig;
  comments: FeatureConfig;
  annotations: FeatureConfig;
}

export interface SystemFeatures {
  // Performance
  performanceMonitoring: FeatureConfig;
  errorReporting: FeatureConfig;
  analytics: FeatureConfig;
  
  // Security
  authentication: FeatureConfig;
  authorization: FeatureConfig;
  auditLogging: FeatureConfig;
  
  // Integration
  apiIntegration: FeatureConfig;
  dataSync: FeatureConfig;
  webhookSupport: FeatureConfig;
}

export interface DataFeatures {
  useMockData: boolean;
  enableCaching: boolean;
  refreshInterval?: number;
}

export interface FeaturesConfig {
  table: TableFeatures;
  ingredient: IngredientFeatures;
  user: UserFeatures;
  system: SystemFeatures;
  data: DataFeatures;
}

// Default feature configuration
export const defaultFeaturesConfig: FeaturesConfig = {
  table: {
    sorting: { enabled: true },
    filtering: { enabled: true },
    pagination: { enabled: true },
    selection: { enabled: true },
    comparison: { enabled: false },
    export: { enabled: true },
    import: { enabled: false },
    search: { enabled: true },
    columnResizing: { enabled: true },
    columnReordering: { enabled: true },
    rowGrouping: { enabled: false },
    columnGrouping: { enabled: false },
    inlineEditing: { enabled: false },
    bulkOperations: { enabled: false },
    dataValidation: { enabled: true },
    virtualization: { enabled: false },
    lazyLoading: { enabled: false },
    caching: { enabled: true },
    showExtendedColumns: false,
    globalSearch: { enabled: true },
    multiFilter: { enabled: true },
    columnFilters: { enabled: true },
    filterPresets: { enabled: true },
    activeFilters: { enabled: true },
    filterStatePersistence: { enabled: true }
  },
  ingredient: {
    ingredientCreation: { enabled: true },
    ingredientEditing: { enabled: true },
    ingredientDeletion: { enabled: true },
    subIngredients: { enabled: true },
    ingredientCategories: { enabled: true },
    supplierManagement: { enabled: true },
    ingredientComparison: { enabled: false },
    batchOperations: { enabled: false },
    ingredientHistory: { enabled: false },
    ingredientValidation: { enabled: true },
    duplicateDetection: { enabled: false },
    dataIntegrity: { enabled: true }
  },
  user: {
    userPreferences: { enabled: true },
    favorites: { enabled: true },
    customViews: { enabled: false },
    columnPreferences: { enabled: true },
    layoutCustomization: { enabled: false },
    themeSelection: { enabled: true },
    sharing: { enabled: false },
    comments: { enabled: false },
    annotations: { enabled: false }
  },
  system: {
    performanceMonitoring: { enabled: false },
    errorReporting: { enabled: true },
    analytics: { enabled: false },
    authentication: { enabled: false },
    authorization: { enabled: false },
    auditLogging: { enabled: false },
    apiIntegration: { enabled: false },
    dataSync: { enabled: false },
    webhookSupport: { enabled: false }
  },
  data: {
    useMockData: true,
    enableCaching: true,
    refreshInterval: 30000
  }
};

// Development feature configuration (more features enabled)
export const developmentFeaturesConfig: FeaturesConfig = {
  table: {
    sorting: { enabled: true },
    filtering: { enabled: true },
    pagination: { enabled: true },
    selection: { enabled: true },
    comparison: { enabled: true },
    export: { enabled: true },
    import: { enabled: true },
    search: { enabled: true },
    columnResizing: { enabled: true },
    columnReordering: { enabled: true },
    rowGrouping: { enabled: true },
    columnGrouping: { enabled: true },
    inlineEditing: { enabled: true },
    bulkOperations: { enabled: true },
    dataValidation: { enabled: true },
    virtualization: { enabled: true },
    lazyLoading: { enabled: true },
    caching: { enabled: true },
    showExtendedColumns: true,
    globalSearch: { enabled: true },
    multiFilter: { enabled: true },
    columnFilters: { enabled: true },
    filterPresets: { enabled: true },
    activeFilters: { enabled: true },
    filterStatePersistence: { enabled: true }
  },
  ingredient: {
    ingredientCreation: { enabled: true },
    ingredientEditing: { enabled: true },
    ingredientDeletion: { enabled: true },
    subIngredients: { enabled: true },
    ingredientCategories: { enabled: true },
    supplierManagement: { enabled: true },
    ingredientComparison: { enabled: true },
    batchOperations: { enabled: true },
    ingredientHistory: { enabled: true },
    ingredientValidation: { enabled: true },
    duplicateDetection: { enabled: true },
    dataIntegrity: { enabled: true }
  },
  user: {
    userPreferences: { enabled: true },
    favorites: { enabled: true },
    customViews: { enabled: true },
    columnPreferences: { enabled: true },
    layoutCustomization: { enabled: true },
    themeSelection: { enabled: true },
    sharing: { enabled: true },
    comments: { enabled: true },
    annotations: { enabled: true }
  },
  system: {
    performanceMonitoring: { enabled: true },
    errorReporting: { enabled: true },
    analytics: { enabled: true },
    authentication: { enabled: true },
    authorization: { enabled: true },
    auditLogging: { enabled: true },
    apiIntegration: { enabled: true },
    dataSync: { enabled: true },
    webhookSupport: { enabled: true }
  },
  data: {
    useMockData: true,
    enableCaching: true,
    refreshInterval: 15000
  }
};

// Production feature configuration (minimal features for performance)
export const productionFeaturesConfig: FeaturesConfig = {
  table: {
    sorting: { enabled: true },
    filtering: { enabled: true },
    pagination: { enabled: true },
    selection: { enabled: false },
    comparison: { enabled: false },
    export: { enabled: true },
    import: { enabled: false },
    search: { enabled: true },
    columnResizing: { enabled: false },
    columnReordering: { enabled: false },
    rowGrouping: { enabled: false },
    columnGrouping: { enabled: false },
    inlineEditing: { enabled: false },
    bulkOperations: { enabled: false },
    dataValidation: { enabled: true },
    virtualization: { enabled: true },
    lazyLoading: { enabled: true },
    caching: { enabled: true },
    showExtendedColumns: false,
    globalSearch: { enabled: true },
    multiFilter: { enabled: true },
    columnFilters: { enabled: true },
    filterPresets: { enabled: false },
    activeFilters: { enabled: true },
    filterStatePersistence: { enabled: true }
  },
  ingredient: {
    ingredientCreation: { enabled: true },
    ingredientEditing: { enabled: true },
    ingredientDeletion: { enabled: false },
    subIngredients: { enabled: true },
    ingredientCategories: { enabled: true },
    supplierManagement: { enabled: false },
    ingredientComparison: { enabled: false },
    batchOperations: { enabled: false },
    ingredientHistory: { enabled: false },
    ingredientValidation: { enabled: true },
    duplicateDetection: { enabled: false },
    dataIntegrity: { enabled: true }
  },
  user: {
    userPreferences: { enabled: true },
    favorites: { enabled: true },
    customViews: { enabled: false },
    columnPreferences: { enabled: true },
    layoutCustomization: { enabled: false },
    themeSelection: { enabled: true },
    sharing: { enabled: false },
    comments: { enabled: false },
    annotations: { enabled: false }
  },
  system: {
    performanceMonitoring: { enabled: false },
    errorReporting: { enabled: true },
    analytics: { enabled: false },
    authentication: { enabled: false },
    authorization: { enabled: false },
    auditLogging: { enabled: false },
    apiIntegration: { enabled: false },
    dataSync: { enabled: false },
    webhookSupport: { enabled: false }
  },
  data: {
    useMockData: false,
    enableCaching: true,
    refreshInterval: 60000
  }
};

// Feature configuration factory
export const getFeaturesConfig = (environment: 'development' | 'production' | 'default' = 'default'): FeaturesConfig => {
  switch (environment) {
    case 'development':
      return developmentFeaturesConfig;
    case 'production':
      return productionFeaturesConfig;
    default:
      return defaultFeaturesConfig;
  }
};

// Feature utility functions
export const isFeatureEnabled = (config: FeaturesConfig, path: string): boolean => {
  const keys = path.split('.');
  let current: any = config;
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return false;
    }
  }
  
  return current?.enabled === true;
};

export const getFeatureOptions = (config: FeaturesConfig, path: string): Record<string, any> => {
  const keys = path.split('.');
  let current: any = config;
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return {};
    }
  }
  
  return current?.options || {};
};
