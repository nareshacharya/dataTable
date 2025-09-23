/**
 * Application Constants
 * 
 * This file contains all application-wide constants, default values,
 * and configuration constants for the data table application.
 */

// Application information
export const APP_INFO = {
  name: 'Data Table',
  version: '1.0.0',
  description: 'A comprehensive data table application with ingredient management',
  author: 'Data Table Team',
  repository: 'https://github.com/datatable/datatable',
  license: 'MIT',
  buildDate: new Date().toISOString(),
} as const;

// Environment constants
export const ENVIRONMENT = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  TESTING: 'testing',
  STAGING: 'staging',
} as const;

// API constants
export const API_CONSTANTS = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000, // 1 second
  RATE_LIMIT: {
    REQUESTS_PER_MINUTE: 60,
    BURST_LIMIT: 10,
  },
  ENDPOINTS: {
    INGREDIENTS: '/ingredients',
    USERS: '/users',
    TABLES: '/tables',
    CONFIG: '/config',
    AUTH: '/auth',
  },
} as const;

// Storage constants
export const STORAGE_CONSTANTS = {
  KEYS: {
    THEME: 'theme-preference',
    CONFIG: 'app-config',
    USER_PREFERENCES: 'user-preferences',
    TABLE_STATE: 'table-state',
    COLUMN_PREFERENCES: 'column-preferences',
    SEARCH_HISTORY: 'search-history',
    FAVORITES: 'favorites',
    FILTER_STATE: 'filter-state',
    SEARCH_STATE: 'search-state',
    SORT_STATE: 'sort-state',
    FILTER_PRESETS: 'filter-presets',
  },
  LIMITS: {
    MAX_KEY_LENGTH: 100,
    MAX_VALUE_LENGTH: 1024 * 1024, // 1MB
    MAX_TOTAL_SIZE: 5 * 1024 * 1024, // 5MB
    MAX_EXPIRATION_TIME: 365 * 24 * 60 * 60 * 1000, // 1 year
  },
  VERSIONS: {
    THEME: '1.0.0',
    CONFIG: '1.0.0',
    USER_PREFERENCES: '1.0.0',
    TABLE_STATE: '1.0.0',
    FILTER_STATE: '1.0.0',
    SEARCH_STATE: '1.0.0',
    SORT_STATE: '1.0.0',
    FILTER_PRESETS: '1.0.0',
  },
} as const;

// Table constants
export const TABLE_CONSTANTS = {
  DEFAULT_PAGE_SIZE: 25,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100, 200],
  MAX_PAGE_SIZE: 1000,
  DEFAULT_SORT_DIRECTION: 'asc' as const,
  SORT_DIRECTIONS: ['asc', 'desc'] as const,
  DEFAULT_COLUMN_WIDTH: 150,
  MIN_COLUMN_WIDTH: 50,
  MAX_COLUMN_WIDTH: 500,
  VIRTUALIZATION_THRESHOLD: 1000,
  CACHE_SIZE: 1000,
  DEBOUNCE_DELAY: 300, // milliseconds
  THROTTLE_DELAY: 100, // milliseconds
} as const;

// Filter constants
export const FILTER_CONSTANTS = {
  TYPES: ['text', 'number', 'date', 'select', 'range', 'multiSelect', 'boolean', 'custom'] as const,
  DEFAULT_TYPE: 'text' as const,
  MAX_FILTERS: 10,
  MAX_FILTER_VALUES: 100,
  DEBOUNCE_DELAY: 300, // milliseconds
  THROTTLE_DELAY: 100, // milliseconds
  PERSISTENCE_KEY: 'filter-state',
  VERSION: '1.0.0',
} as const;

// Search constants
export const SEARCH_CONSTANTS = {
  TYPES: ['text', 'fuzzy', 'exact', 'regex'] as const,
  DEFAULT_TYPE: 'text' as const,
  MIN_QUERY_LENGTH: 2,
  MAX_QUERY_LENGTH: 100,
  DEBOUNCE_DELAY: 300, // milliseconds
  THROTTLE_DELAY: 100, // milliseconds
  PERSISTENCE_KEY: 'search-state',
  VERSION: '1.0.0',
  HIGHLIGHT_CLASS: 'search-highlight',
} as const;

// Sorting constants
export const SORTING_CONSTANTS = {
  TYPES: ['single', 'multi', 'custom'] as const,
  DEFAULT_TYPE: 'single' as const,
  MAX_SORTS: 5,
  DEFAULT_DIRECTION: 'asc' as const,
  DIRECTIONS: ['asc', 'desc'] as const,
  PERSISTENCE_KEY: 'sort-state',
  VERSION: '1.0.0',
} as const;

// Ingredient constants
export const INGREDIENT_CONSTANTS = {
  MAX_NAME_LENGTH: 100,
  MAX_DESCRIPTION_LENGTH: 1000,
  MAX_TAGS_COUNT: 10,
  MAX_TAG_LENGTH: 50,
  MAX_SUPPLIERS_COUNT: 5,
  MAX_APPLICATIONS_COUNT: 20,
  MAX_COMPATIBLE_INGREDIENTS_COUNT: 50,
  MAX_INCOMPATIBLE_INGREDIENTS_COUNT: 50,
  MAX_SYNERGIES_COUNT: 30,
  MAX_FRAGRANCE_PROFILE_COUNT: 15,
  MAX_FRAGRANCE_DESCRIPTION_LENGTH: 500,
  MAX_NOTES_LENGTH: 2000,
  MAX_CERTIFICATES_COUNT: 10,
  MAX_TEST_REPORTS_COUNT: 10,
  MAX_QUALITY_ISSUES_COUNT: 20,
  MAX_RESEARCH_NOTES_LENGTH: 1000,
  MAX_DEVELOPMENT_HISTORY_LENGTH: 1000,
  MAX_PATENT_NUMBER_LENGTH: 50,
  MAX_COLLABORATION_OPPORTUNITIES_COUNT: 10,
  MAX_RESEARCH_PRIORITIES_COUNT: 10,
  MAX_USER_RATINGS_COUNT: 100,
  MAX_PERFORMANCE_METRICS_COUNT: 20,
  MAX_COMPETITOR_ANALYSIS_LENGTH: 500,
} as const;

// User constants
export const USER_CONSTANTS = {
  MAX_USERNAME_LENGTH: 50,
  MAX_EMAIL_LENGTH: 254,
  MAX_FIRST_NAME_LENGTH: 50,
  MAX_LAST_NAME_LENGTH: 50,
  MAX_DISPLAY_NAME_LENGTH: 100,
  MAX_AVATAR_URL_LENGTH: 500,
  MAX_FAVORITES_COUNT: 100,
  MAX_SEARCH_HISTORY_COUNT: 50,
  MAX_ACTIVITIES_COUNT: 1000,
  MAX_SESSIONS_COUNT: 10,
  MAX_DASHBOARDS_COUNT: 10,
  MAX_WORKSPACES_COUNT: 5,
  MAX_COLUMN_PREFERENCES_COUNT: 20,
  MAX_TABLE_VIEWS_COUNT: 50,
  MAX_NOTES_LENGTH: 1000,
  MAX_DESCRIPTION_LENGTH: 500,
  MAX_WIDGETS_COUNT: 20,
  MAX_TABLES_PER_WORKSPACE: 10,
} as const;

// Theme constants
export const THEME_CONSTANTS = {
  VARIANTS: ['light', 'dark'] as const,
  DEFAULT_VARIANT: 'light' as const,
  STORAGE_KEY: 'theme-preference',
  CSS_VARIABLE_PREFIX: '--color-',
  TRANSITION_DURATION: 300, // milliseconds
  SYSTEM_THEME_CHECK_INTERVAL: 1000, // milliseconds
} as const;

// Feature constants
export const FEATURE_CONSTANTS = {
  CATEGORIES: ['table', 'ingredient', 'user', 'system'] as const,
  DEFAULT_ENVIRONMENT: 'default' as const,
  ENVIRONMENTS: ['development', 'production', 'default'] as const,
  STORAGE_KEY: 'app-config',
  RUNTIME_UPDATE_ENABLED: true,
  PERSISTENCE_ENABLED: true,
} as const;

// Validation constants
export const VALIDATION_CONSTANTS = {
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_PATTERN: /^\+?[\d\s\-\(\)]+$/,
  URL_PATTERN: /^https?:\/\/.+/,
  UUID_PATTERN: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  HEX_COLOR_PATTERN: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
  ALPHANUMERIC_PATTERN: /^[a-zA-Z0-9]+$/,
  ALPHA_PATTERN: /^[a-zA-Z]+$/,
  NUMERIC_PATTERN: /^[0-9]+$/,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 50,
  NAME_MIN_LENGTH: 1,
  NAME_MAX_LENGTH: 100,
  DESCRIPTION_MAX_LENGTH: 1000,
  NOTES_MAX_LENGTH: 2000,
} as const;

// Formatting constants
export const FORMATTING_CONSTANTS = {
  DEFAULT_LOCALE: 'en-US',
  DEFAULT_CURRENCY: 'USD',
  DEFAULT_DATE_FORMAT: 'MM/DD/YYYY',
  DEFAULT_TIME_FORMAT: '12h',
  DEFAULT_NUMBER_FORMAT: {
    decimalSeparator: '.',
    thousandsSeparator: ',',
    currency: 'USD',
  },
  FILE_SIZE_UNITS: {
    BINARY: ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'],
    DECIMAL: ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'],
  },
  TEMPERATURE_UNITS: ['celsius', 'fahrenheit', 'kelvin'] as const,
  DURATION_UNITS: ['year', 'month', 'week', 'day', 'hour', 'minute', 'second'] as const,
} as const;

// Component constants
export const COMPONENT_CONSTANTS = {
  DEFAULT_SIZES: {
    BUTTON: 'md',
    INPUT: 'md',
    MODAL: 'md',
    ICON: 'md',
    LOADING: 'md',
  },
  DEFAULT_VARIANTS: {
    BUTTON: 'primary',
    INPUT: 'default',
    MODAL: 'centered',
    ICON: 'outline',
    LOADING: 'spinner',
  },
  DEFAULT_STATES: {
    BUTTON: 'default',
    INPUT: 'default',
    LOADING: 'default',
  },
  ANIMATION_DURATIONS: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500,
  },
  Z_INDEX: {
    DROPDOWN: 1000,
    STICKY: 1020,
    FIXED: 1030,
    MODAL_BACKDROP: 1040,
    MODAL: 1050,
    POPOVER: 1060,
    TOOLTIP: 1070,
  },
} as const;

// Error constants
export const ERROR_CONSTANTS = {
  CODES: {
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    NETWORK_ERROR: 'NETWORK_ERROR',
    AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
    AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
    NOT_FOUND_ERROR: 'NOT_FOUND_ERROR',
    SERVER_ERROR: 'SERVER_ERROR',
    TIMEOUT_ERROR: 'TIMEOUT_ERROR',
    QUOTA_EXCEEDED_ERROR: 'QUOTA_EXCEEDED_ERROR',
    UNKNOWN_ERROR: 'UNKNOWN_ERROR',
  },
  MESSAGES: {
    VALIDATION_ERROR: 'Validation failed',
    NETWORK_ERROR: 'Network connection failed',
    AUTHENTICATION_ERROR: 'Authentication required',
    AUTHORIZATION_ERROR: 'Insufficient permissions',
    NOT_FOUND_ERROR: 'Resource not found',
    SERVER_ERROR: 'Internal server error',
    TIMEOUT_ERROR: 'Request timeout',
    QUOTA_EXCEEDED_ERROR: 'Storage quota exceeded',
    UNKNOWN_ERROR: 'An unknown error occurred',
  },
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
} as const;

// Performance constants
export const PERFORMANCE_CONSTANTS = {
  DEBOUNCE_DELAYS: {
    SEARCH: 300,
    INPUT: 150,
    SCROLL: 100,
    RESIZE: 250,
  },
  THROTTLE_DELAYS: {
    SCROLL: 16, // 60fps
    RESIZE: 100,
    MOUSEMOVE: 16,
  },
  CACHE_TTL: {
    SHORT: 5 * 60 * 1000, // 5 minutes
    MEDIUM: 30 * 60 * 1000, // 30 minutes
    LONG: 24 * 60 * 60 * 1000, // 24 hours
  },
  MAX_CACHE_SIZE: 1000,
  VIRTUALIZATION_THRESHOLD: 1000,
  LAZY_LOADING_THRESHOLD: 100,
} as const;

// Accessibility constants
export const ACCESSIBILITY_CONSTANTS = {
  ARIA_LABELS: {
    CLOSE_BUTTON: 'Close',
    MENU_BUTTON: 'Open menu',
    SEARCH_BUTTON: 'Search',
    FILTER_BUTTON: 'Filter',
    SORT_BUTTON: 'Sort',
    EXPAND_BUTTON: 'Expand',
    COLLAPSE_BUTTON: 'Collapse',
    LOADING: 'Loading',
    ERROR: 'Error',
    SUCCESS: 'Success',
    WARNING: 'Warning',
    INFO: 'Information',
  },
  KEYBOARD_SHORTCUTS: {
    ESCAPE: 'Escape',
    ENTER: 'Enter',
    SPACE: ' ',
    TAB: 'Tab',
    ARROW_UP: 'ArrowUp',
    ARROW_DOWN: 'ArrowDown',
    ARROW_LEFT: 'ArrowLeft',
    ARROW_RIGHT: 'ArrowRight',
    HOME: 'Home',
    END: 'End',
    PAGE_UP: 'PageUp',
    PAGE_DOWN: 'PageDown',
  },
  FOCUS_MANAGEMENT: {
    TRAP_FOCUS: true,
    RESTORE_FOCUS: true,
    INITIAL_FOCUS: true,
  },
  SCREEN_READER: {
    ANNOUNCE_CHANGES: true,
    LIVE_REGIONS: true,
    DESCRIBED_BY: true,
  },
} as const;

// Development constants
export const DEVELOPMENT_CONSTANTS = {
  DEBUG_MODE: process.env.NODE_ENV === 'development',
  LOG_LEVEL: process.env.NODE_ENV === 'development' ? 'debug' : 'error',
  HOT_RELOAD: process.env.NODE_ENV === 'development',
  SOURCE_MAPS: process.env.NODE_ENV === 'development',
  PERFORMANCE_MONITORING: process.env.NODE_ENV === 'development',
  ERROR_BOUNDARY: true,
  STRICT_MODE: true,
} as const;

// Export all constants
export const CONSTANTS = {
  APP_INFO,
  ENVIRONMENT,
  API_CONSTANTS,
  STORAGE_CONSTANTS,
  TABLE_CONSTANTS,
  FILTER_CONSTANTS,
  SEARCH_CONSTANTS,
  SORTING_CONSTANTS,
  INGREDIENT_CONSTANTS,
  USER_CONSTANTS,
  THEME_CONSTANTS,
  FEATURE_CONSTANTS,
  VALIDATION_CONSTANTS,
  FORMATTING_CONSTANTS,
  COMPONENT_CONSTANTS,
  ERROR_CONSTANTS,
  PERFORMANCE_CONSTANTS,
  ACCESSIBILITY_CONSTANTS,
  DEVELOPMENT_CONSTANTS,
} as const;

// Default configuration
export const DEFAULT_CONFIG = {
  theme: {
    variant: THEME_CONSTANTS.DEFAULT_VARIANT,
    storageKey: THEME_CONSTANTS.STORAGE_KEY,
    enableSystemTheme: true,
    enablePersistence: true,
  },
  features: {
    environment: FEATURE_CONSTANTS.DEFAULT_ENVIRONMENT,
    storageKey: FEATURE_CONSTANTS.STORAGE_KEY,
    enablePersistence: FEATURE_CONSTANTS.PERSISTENCE_ENABLED,
    enableRuntimeUpdates: FEATURE_CONSTANTS.RUNTIME_UPDATE_ENABLED,
  },
  table: {
    pageSize: TABLE_CONSTANTS.DEFAULT_PAGE_SIZE,
    pageSizeOptions: TABLE_CONSTANTS.PAGE_SIZE_OPTIONS,
    sortDirection: TABLE_CONSTANTS.DEFAULT_SORT_DIRECTION,
    columnWidth: TABLE_CONSTANTS.DEFAULT_COLUMN_WIDTH,
    virtualizationThreshold: TABLE_CONSTANTS.VIRTUALIZATION_THRESHOLD,
  },
  filter: {
    type: FILTER_CONSTANTS.DEFAULT_TYPE,
    maxFilters: FILTER_CONSTANTS.MAX_FILTERS,
    maxFilterValues: FILTER_CONSTANTS.MAX_FILTER_VALUES,
    debounceDelay: FILTER_CONSTANTS.DEBOUNCE_DELAY,
    throttleDelay: FILTER_CONSTANTS.THROTTLE_DELAY,
    persistenceKey: FILTER_CONSTANTS.PERSISTENCE_KEY,
    version: FILTER_CONSTANTS.VERSION,
  },
  search: {
    type: SEARCH_CONSTANTS.DEFAULT_TYPE,
    minQueryLength: SEARCH_CONSTANTS.MIN_QUERY_LENGTH,
    maxQueryLength: SEARCH_CONSTANTS.MAX_QUERY_LENGTH,
    debounceDelay: SEARCH_CONSTANTS.DEBOUNCE_DELAY,
    throttleDelay: SEARCH_CONSTANTS.THROTTLE_DELAY,
    persistenceKey: SEARCH_CONSTANTS.PERSISTENCE_KEY,
    version: SEARCH_CONSTANTS.VERSION,
    highlightClass: SEARCH_CONSTANTS.HIGHLIGHT_CLASS,
  },
  sorting: {
    type: SORTING_CONSTANTS.DEFAULT_TYPE,
    maxSorts: SORTING_CONSTANTS.MAX_SORTS,
    defaultDirection: SORTING_CONSTANTS.DEFAULT_DIRECTION,
    directions: SORTING_CONSTANTS.DIRECTIONS,
    persistenceKey: SORTING_CONSTANTS.PERSISTENCE_KEY,
    version: SORTING_CONSTANTS.VERSION,
  },
  api: {
    baseUrl: API_CONSTANTS.BASE_URL,
    timeout: API_CONSTANTS.TIMEOUT,
    retryAttempts: API_CONSTANTS.RETRY_ATTEMPTS,
    retryDelay: API_CONSTANTS.RETRY_DELAY,
  },
  storage: {
    maxKeyLength: STORAGE_CONSTANTS.LIMITS.MAX_KEY_LENGTH,
    maxValueLength: STORAGE_CONSTANTS.LIMITS.MAX_VALUE_LENGTH,
    maxTotalSize: STORAGE_CONSTANTS.LIMITS.MAX_TOTAL_SIZE,
    maxExpirationTime: STORAGE_CONSTANTS.LIMITS.MAX_EXPIRATION_TIME,
  },
  validation: {
    emailPattern: VALIDATION_CONSTANTS.EMAIL_PATTERN,
    phonePattern: VALIDATION_CONSTANTS.PHONE_PATTERN,
    urlPattern: VALIDATION_CONSTANTS.URL_PATTERN,
    passwordMinLength: VALIDATION_CONSTANTS.PASSWORD_MIN_LENGTH,
    passwordMaxLength: VALIDATION_CONSTANTS.PASSWORD_MAX_LENGTH,
  },
  formatting: {
    locale: FORMATTING_CONSTANTS.DEFAULT_LOCALE,
    currency: FORMATTING_CONSTANTS.DEFAULT_CURRENCY,
    dateFormat: FORMATTING_CONSTANTS.DEFAULT_DATE_FORMAT,
    timeFormat: FORMATTING_CONSTANTS.DEFAULT_TIME_FORMAT,
    numberFormat: FORMATTING_CONSTANTS.DEFAULT_NUMBER_FORMAT,
  },
  performance: {
    debounceDelays: PERFORMANCE_CONSTANTS.DEBOUNCE_DELAYS,
    throttleDelays: PERFORMANCE_CONSTANTS.THROTTLE_DELAYS,
    cacheTtl: PERFORMANCE_CONSTANTS.CACHE_TTL,
    maxCacheSize: PERFORMANCE_CONSTANTS.MAX_CACHE_SIZE,
  },
  accessibility: {
    ariaLabels: ACCESSIBILITY_CONSTANTS.ARIA_LABELS,
    keyboardShortcuts: ACCESSIBILITY_CONSTANTS.KEYBOARD_SHORTCUTS,
    focusManagement: ACCESSIBILITY_CONSTANTS.FOCUS_MANAGEMENT,
    screenReader: ACCESSIBILITY_CONSTANTS.SCREEN_READER,
  },
} as const;

// Constants are already exported individually above
