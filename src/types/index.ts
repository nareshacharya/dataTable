// Global type definitions for the Data Table application
import type { ReactNode } from 'react'

// Re-export all types from the new architecture
export type {
  // Configuration types
  FeatureConfig,
  TableFeatures,
  IngredientFeatures,
  UserFeatures,
  SystemFeatures,
  FeaturesConfig,
  ThemeVariant,
  ThemeConfig,
  Theme,
  ColorPalette,
  ColorScheme,
  TypographyScale,
  TypographyConfig,
  SpacingConfig,
  ComponentStyles,
  ButtonStyles,
  InputStyles,
  TableStyles,
  AppConfig,
} from '../config';

export type {
  // Model types
  BaseIngredient,
  PhysicalProperties,
  ChemicalProperties,
  SensoryProperties,
  CommercialProperties,
  SupplierInfo,
  UsageProperties,
  RegulatoryInfo,
  QualityControl,
  EnvironmentalImpact,
  ResearchData,
  AnalyticsData,
  IngredientHierarchy,
  Ingredient,
  SubIngredient,
  IngredientCategory,
  IngredientSearchCriteria,
  IngredientSearchResult,
  IngredientComparison,
  IngredientBatch,
  IngredientUsage,
  AdvancedTableColumn,
  AdvancedTableConfig,
  AdvancedTableState,
  SortingState,
  ColumnFiltersState,
  PaginationState,
  RowSelectionState,
  VisibilityState,
  ColumnSizingState,
  ColumnPinningState,
  GroupingState,
  ExpandedState,
  TableInstance,
  TableAction,
  TableReducer,
  TableContext,
  ColumnGroup,
  TableToolbarConfig,
  TableExportConfig,
  TableImportConfig,
  TableValidationRule,
  TablePerformanceMetrics,
  TableAccessibilityConfig,
  AdvancedTableProps,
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
  HttpMethod,
  HttpStatusCode,
  ApiResponseStatus,
  BaseApiResponse,
  ApiError,
  ApiWarning,
  ApiMeta,
  ApiPagination,
  ApiRateLimit,
  ApiSuccessResponse,
  ApiErrorResponse,
  ApiPaginatedResponse,
  ApiRequestConfig,
  ApiRequestOptions,
  ApiClientConfig,
  ApiInterceptor,
  ApiCacheEntry,
  ApiService,
  ApiEndpoint,
  ApiParameter,
  ApiRequestBody,
  ApiResponseDefinition,
  ApiDocumentation,
  ApiValidationError,
  ApiAuthentication,
  ApiBatchRequest,
  ApiBatchResponse,
  ApiWebhook,
  ApiWebhookPayload,
  ApiHealthCheck,
  ApiMetrics,
  ApiAuditLog,
  ApiFeatureFlag,
  ApiConfiguration,
} from '../models';

export type {
  // Component types
  ButtonVariant,
  ButtonSize,
  ButtonState,
  ButtonProps,
  ButtonGroupProps,
  ButtonIconButtonProps,
  InputType,
  InputSize,
  InputState,
  InputProps,
  TextareaProps,
  SelectProps,
  LoadingVariant,
  LoadingSize,
  LoadingColor,
  LoadingProps,
  SkeletonLoaderProps,
  TableSkeletonProps,
  CardSkeletonProps,
  ModalSize,
  ModalVariant,
  ModalProps,
  ConfirmationModalProps,
  AlertModalProps,
  IconSize,
  IconVariant,
  IconProps,
  IconButtonProps,
  IconGroupProps,
} from '../views/components';

export type {
  // Controller types
  ThemeContextType,
  ThemeProviderProps,
  ConfigContextType,
  ConfigProviderProps,
  StorageItem,
  StorageOptions,
  LocalizationContextType,
  LocalizationProviderProps,
} from '../controllers';

export type {
  // Utility types
  ClassValue,
  NumberFormatOptions,
  DateFormatOptions,
  FileSizeFormatOptions,
  TextFormatOptions,
  ValidationResult,
  ValidationRule,
  ValidationOptions,
  ValidationResult as DataValidationResult,
  ValidationError,
  ValidationWarning,
  ValidationRule as DataValidationRule,
  TransformOptions,
  DataMapping,
  ApiUtilsConfig,
  RequestMetrics,
  ApiUtilsOptions,
} from '../utils';

// Legacy types (kept for backward compatibility)
export interface BaseEntity {
  id: string | number;
  createdAt?: string;
  updatedAt?: string;
}

export interface TableColumn<T = any> {
  id: string;
  header: string;
  accessorKey?: keyof T;
  cell?: (info: { getValue: () => any; row: { original: T } }) => ReactNode;
  sortable?: boolean;
  filterable?: boolean;
  width?: number | string;
  minWidth?: number;
  maxWidth?: number;
}

export interface TableConfig {
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  enableSelection?: boolean;
  enableVirtualization?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
}

export interface TableState {
  sorting: Array<{ id: string; desc: boolean }>;
  filtering: Record<string, any>;
  pagination: {
    pageIndex: number;
    pageSize: number;
  };
  selection: Record<string, boolean>;
}

export interface TableProps<T = any> {
  data: T[];
  columns: TableColumn<T>[];
  config?: TableConfig;
  loading?: boolean;
  error?: string | null;
  onRowClick?: (row: T) => void;
  onSelectionChange?: (selectedRows: T[]) => void;
  className?: string;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: number[];
}

export interface FilterProps {
  column: string;
  value: any;
  onChange: (value: any) => void;
  placeholder?: string;
  type?: 'text' | 'select' | 'date' | 'number';
  options?: Array<{ label: string; value: any }>;
}

export interface SortProps {
  column: string;
  direction: 'asc' | 'desc' | null;
  onChange: (column: string, direction: 'asc' | 'desc' | null) => void;
}

// Utility types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Legacy theme types (kept for backward compatibility)
export interface LegacyTheme {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      xs: string;
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
  };
}

// Legacy API types (kept for backward compatibility)
export interface LegacyApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
}

// Legacy localization types (kept for backward compatibility)
export interface LegacyLocalization {
  language: string;
  translations: Record<string, string>;
  fallbackLanguage?: string;
  pluralization?: Record<string, string[]>;
}

export interface LegacyPaginatedResponse<T> extends LegacyApiResponse<T[]> {
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
  };
}

// Type aliases for backward compatibility
export type LegacyThemeAlias = LegacyTheme;
export type ApiResponse<T> = LegacyApiResponse<T>;
export type PaginatedResponse<T> = LegacyPaginatedResponse<T>;
export type Localization = LegacyLocalization;
