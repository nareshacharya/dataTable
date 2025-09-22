/**
 * User Preference Models
 * 
 * This file defines user preference models for saving/loading user configurations,
 * favorites, column preferences, and personalization settings.
 */

// Base user interface
export interface BaseUser {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  avatar?: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
}

// User roles
export type UserRole = 'admin' | 'user' | 'viewer' | 'guest';

// User status
export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending';

// User preferences
export interface UserPreferences {
  // Theme preferences
  theme: {
    variant: 'light' | 'dark' | 'auto';
    primaryColor?: string;
    accentColor?: string;
    fontSize?: 'small' | 'medium' | 'large';
    fontFamily?: string;
  };
  
  // Language and localization
  language: string;
  timezone: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
  numberFormat: {
    decimalSeparator: string;
    thousandsSeparator: string;
    currency: string;
  };
  
  // UI preferences
  ui: {
    compactMode: boolean;
    showTooltips: boolean;
    showAnimations: boolean;
    sidebarCollapsed: boolean;
    sidebarPosition: 'left' | 'right';
    density: 'compact' | 'comfortable' | 'spacious';
  };
  
  // Notification preferences
  notifications: {
    email: boolean;
    push: boolean;
    inApp: boolean;
    sound: boolean;
    frequency: 'immediate' | 'daily' | 'weekly' | 'never';
    types: {
      systemUpdates: boolean;
      dataChanges: boolean;
      collaboration: boolean;
      errors: boolean;
    };
  };
  
  // Privacy preferences
  privacy: {
    shareUsageData: boolean;
    shareErrorReports: boolean;
    allowAnalytics: boolean;
    allowCookies: boolean;
  };
}

// Column preferences for tables
export interface ColumnPreferences {
  tableId: string;
  columns: Array<{
    id: string;
    visible: boolean;
    width?: number;
    order: number;
    pinned?: 'left' | 'right' | false;
  }>;
  sorting?: Array<{
    id: string;
    direction: 'asc' | 'desc';
  }>;
  filtering?: Record<string, any>;
  grouping?: Array<{
    id: string;
    expanded: boolean;
  }>;
  lastUpdated: Date;
}

// Table view preferences
export interface TableViewPreferences {
  tableId: string;
  viewName: string;
  isDefault: boolean;
  columns: ColumnPreferences;
  pagination: {
    pageSize: number;
    pageSizeOptions: number[];
  };
  layout: {
    density: 'compact' | 'comfortable' | 'spacious';
    showBorders: boolean;
    showStripes: boolean;
    showHover: boolean;
  };
  features: {
    enableSorting: boolean;
    enableFiltering: boolean;
    enableSelection: boolean;
    enableExport: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

// User favorites
export interface UserFavorite {
  id: string;
  userId: string;
  type: 'ingredient' | 'table' | 'view' | 'search' | 'report';
  itemId: string;
  itemName: string;
  itemDescription?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// User search history
export interface UserSearchHistory {
  id: string;
  userId: string;
  query: string;
  filters?: Record<string, any>;
  resultsCount: number;
  searchType: 'ingredient' | 'table' | 'global';
  timestamp: Date;
  success: boolean;
}

// User activity log
export interface UserActivity {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, any>;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
  sessionId?: string;
}

// User session
export interface UserSession {
  id: string;
  userId: string;
  token: string;
  refreshToken?: string;
  expiresAt: Date;
  createdAt: Date;
  lastActivityAt: Date;
  ipAddress?: string;
  userAgent?: string;
  isActive: boolean;
}

// User dashboard configuration
export interface UserDashboard {
  id: string;
  userId: string;
  name: string;
  isDefault: boolean;
  layout: {
    columns: number;
    rows: number;
    widgets: Array<{
      id: string;
      type: string;
      position: { x: number; y: number };
      size: { width: number; height: number };
      config: Record<string, any>;
    }>;
  };
  createdAt: Date;
  updatedAt: Date;
}

// User workspace preferences
export interface UserWorkspace {
  id: string;
  userId: string;
  name: string;
  description?: string;
  isDefault: boolean;
  tables: Array<{
    tableId: string;
    viewId?: string;
    position: { x: number; y: number };
    size: { width: number; height: number };
    isMinimized: boolean;
  }>;
  layout: {
    type: 'grid' | 'freeform';
    columns: number;
    rows: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// User collaboration preferences
export interface UserCollaboration {
  userId: string;
  sharing: {
    allowSharing: boolean;
    defaultVisibility: 'private' | 'team' | 'public';
    requireApproval: boolean;
  };
  notifications: {
    mentions: boolean;
    comments: boolean;
    changes: boolean;
    invitations: boolean;
  };
  permissions: {
    canCreateTables: boolean;
    canEditTables: boolean;
    canDeleteTables: boolean;
    canShareTables: boolean;
    canExportData: boolean;
    canImportData: boolean;
  };
}

// User data export/import preferences
export interface UserDataPreferences {
  userId: string;
  export: {
    defaultFormat: 'csv' | 'json' | 'excel' | 'pdf';
    includeMetadata: boolean;
    includeFilters: boolean;
    includeSorting: boolean;
    compressionEnabled: boolean;
  };
  import: {
    defaultFormat: 'csv' | 'json' | 'excel';
    validateData: boolean;
    createBackup: boolean;
    overwriteExisting: boolean;
    notifyOnCompletion: boolean;
  };
  backup: {
    autoBackup: boolean;
    backupFrequency: 'daily' | 'weekly' | 'monthly';
    retentionDays: number;
    includeSettings: boolean;
    includeData: boolean;
  };
}

// User accessibility preferences
export interface UserAccessibility {
  userId: string;
  visual: {
    highContrast: boolean;
    reducedMotion: boolean;
    largeText: boolean;
    colorBlindSupport: boolean;
  };
  motor: {
    keyboardNavigation: boolean;
    voiceControl: boolean;
    gestureControl: boolean;
    switchControl: boolean;
  };
  cognitive: {
    simplifiedUI: boolean;
    focusIndicators: boolean;
    errorPrevention: boolean;
    clearLabels: boolean;
  };
  auditory: {
    visualAlerts: boolean;
    captions: boolean;
    audioDescriptions: boolean;
  };
}

// Complete user model
export interface User extends BaseUser {
  preferences: UserPreferences;
  columnPreferences: ColumnPreferences[];
  tableViews: TableViewPreferences[];
  favorites: UserFavorite[];
  searchHistory: UserSearchHistory[];
  activities: UserActivity[];
  sessions: UserSession[];
  dashboards: UserDashboard[];
  workspaces: UserWorkspace[];
  collaboration: UserCollaboration;
  dataPreferences: UserDataPreferences;
  accessibility: UserAccessibility;
  
  // Metadata
  lastPreferencesUpdate: Date;
  preferencesVersion: string;
}

// User profile update
export interface UserProfileUpdate {
  firstName?: string;
  lastName?: string;
  displayName?: string;
  avatar?: string;
  email?: string;
  preferences?: Partial<UserPreferences>;
}

// User preference update
export interface UserPreferenceUpdate {
  path: string; // dot notation path like 'theme.variant' or 'ui.compactMode'
  value: any;
  timestamp: Date;
}

// User preference validation
export interface UserPreferenceValidation {
  path: string;
  value: any;
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

// User preference migration
export interface UserPreferenceMigration {
  fromVersion: string;
  toVersion: string;
  migrations: Array<{
    path: string;
    transform: (value: any) => any;
    description: string;
  }>;
}

// User preference export/import
export interface UserPreferenceExport {
  userId: string;
  exportDate: Date;
  version: string;
  preferences: UserPreferences;
  columnPreferences: ColumnPreferences[];
  tableViews: TableViewPreferences[];
  favorites: UserFavorite[];
  dashboards: UserDashboard[];
  workspaces: UserWorkspace[];
}

// User preference import
export interface UserPreferenceImport {
  userId: string;
  importDate: Date;
  sourceVersion: string;
  preferences: UserPreferenceExport;
  mergeStrategy: 'replace' | 'merge' | 'prompt';
  conflicts: Array<{
    path: string;
    currentValue: any;
    importedValue: any;
    resolution: 'keep_current' | 'use_imported' | 'merge';
  }>;
}

// User preference analytics
export interface UserPreferenceAnalytics {
  userId: string;
  period: 'daily' | 'weekly' | 'monthly';
  metrics: {
    preferencesChanged: number;
    mostChangedPreferences: Array<{
      path: string;
      changeCount: number;
    }>;
    usagePatterns: Record<string, number>;
    featureAdoption: Record<string, boolean>;
  };
  timestamp: Date;
}

// Export all types
export type {
  BaseUser,
  UserRole,
  UserStatus,
  UserPreferences,
  ColumnPreferences,
  TableViewPreferences,
  UserFavorite,
  UserSearchHistory,
  UserActivity,
  UserSession,
  UserDashboard,
  UserWorkspace,
  UserCollaboration,
  UserDataPreferences,
  UserAccessibility,
  User,
  UserProfileUpdate,
  UserPreferenceUpdate,
  UserPreferenceValidation,
  UserPreferenceMigration,
  UserPreferenceExport,
  UserPreferenceImport,
  UserPreferenceAnalytics,
};
