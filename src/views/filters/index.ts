/**
 * Filters Views Index
 * 
 * Centralized access point for all filter UI components and functionality.
 * Exports all filter components and provides a unified interface for filter views.
 */

// Export all filter components
export { GlobalSearch } from './GlobalSearch';
export { CategoryFilter } from './CategoryFilter';
export { StatusFilter } from './StatusFilter';
export { SupplierFilter } from './SupplierFilter';
export { StockFilter } from './StockFilter';
export { ColumnFilter } from './ColumnFilter';
export { FilterToolbar } from './FilterToolbar';
export { ActiveFilters } from './ActiveFilters';
export { FilterPresets } from './FilterPresets';

// Export component-specific components
export { SearchHighlight } from './GlobalSearch';
export { CategoryBadge } from './CategoryFilter';
export { StatusBadge, StatusIndicator } from './StatusFilter';
export { SupplierBadge } from './SupplierFilter';
export { StockLevelBadge, StockLevelIndicator } from './StockFilter';
export { ColumnFilterBadge } from './ColumnFilter';

// Export all types
export type {
  GlobalSearchProps,
  SearchHighlightProps,
} from './GlobalSearch';

export type {
  CategoryFilterProps,
  CategoryBadgeProps,
} from './CategoryFilter';

export type {
  StatusFilterProps,
  StatusBadgeProps,
  StatusIndicatorProps,
} from './StatusFilter';

export type {
  SupplierFilterProps,
  SupplierBadgeProps,
} from './SupplierFilter';

export type {
  StockFilterProps,
  StockLevelBadgeProps,
  StockLevelIndicatorProps,
} from './StockFilter';

export type {
  ColumnFilterProps,
  ColumnFilterBadgeProps,
} from './ColumnFilter';

export type {
  FilterToolbarProps,
} from './FilterToolbar';

export type {
  ActiveFiltersProps,
} from './ActiveFilters';

export type {
  FilterPresetsProps,
} from './FilterPresets';

// Filter component factory function
export const createFilterComponents = (data: any[], options: {
  enableGlobalSearch?: boolean;
  enableCategoryFilter?: boolean;
  enableStatusFilter?: boolean;
  enableSupplierFilter?: boolean;
  enableStockFilter?: boolean;
  enableColumnFilter?: boolean;
  enableFilterToolbar?: boolean;
  enableActiveFilters?: boolean;
  enableFilterPresets?: boolean;
} = {}) => {
  const {
    enableGlobalSearch = true,
    enableCategoryFilter = true,
    enableStatusFilter = true,
    enableSupplierFilter = true,
    enableStockFilter = true,
    enableColumnFilter = true,
    enableFilterToolbar = true,
    enableActiveFilters = true,
    enableFilterPresets = true,
  } = options;

  const components: any = {};

  if (enableGlobalSearch) {
    const { GlobalSearch } = require('./GlobalSearch');
    components.GlobalSearch = GlobalSearch;
  }

  if (enableCategoryFilter) {
    const { CategoryFilter } = require('./CategoryFilter');
    components.CategoryFilter = CategoryFilter;
  }

  if (enableStatusFilter) {
    const { StatusFilter } = require('./StatusFilter');
    components.StatusFilter = StatusFilter;
  }

  if (enableSupplierFilter) {
    const { SupplierFilter } = require('./SupplierFilter');
    components.SupplierFilter = SupplierFilter;
  }

  if (enableStockFilter) {
    const { StockFilter } = require('./StockFilter');
    components.StockFilter = StockFilter;
  }

  if (enableColumnFilter) {
    const { ColumnFilter } = require('./ColumnFilter');
    components.ColumnFilter = ColumnFilter;
  }

  if (enableFilterToolbar) {
    const { FilterToolbar } = require('./FilterToolbar');
    components.FilterToolbar = FilterToolbar;
  }

  if (enableActiveFilters) {
    const { ActiveFilters } = require('./ActiveFilters');
    components.ActiveFilters = ActiveFilters;
  }

  if (enableFilterPresets) {
    const { FilterPresets } = require('./FilterPresets');
    components.FilterPresets = FilterPresets;
  }

  return components;
};

// Filter utilities
export const filterViewUtils = {
  // Get filter component by type
  getFilterComponent: (type: string) => {
    const componentMap: Record<string, string> = {
      'global-search': 'GlobalSearch',
      'category': 'CategoryFilter',
      'status': 'StatusFilter',
      'supplier': 'SupplierFilter',
      'stock': 'StockFilter',
      'column': 'ColumnFilter',
    };
    
    return componentMap[type];
  },

  // Get filter badge component by type
  getFilterBadgeComponent: (type: string) => {
    const badgeMap: Record<string, string> = {
      'category': 'CategoryBadge',
      'status': 'StatusBadge',
      'supplier': 'SupplierBadge',
      'stock': 'StockLevelBadge',
      'column': 'ColumnFilterBadge',
    };
    
    return badgeMap[type];
  },

  // Check if filter type is supported
  isFilterTypeSupported: (type: string): boolean => {
    const supportedTypes = [
      'global-search',
      'category',
      'status',
      'supplier',
      'stock',
      'column',
    ];
    
    return supportedTypes.includes(type);
  },

  // Get default filter props
  getDefaultFilterProps: (type: string, data: any[]) => {
    const defaultProps: Record<string, any> = {
      'global-search': {
        data,
        placeholder: 'Search across all columns...',
        showSuggestions: true,
        showHistory: true,
        showClearButton: true,
        showResultsCount: true,
      },
      'category': {
        data,
        placeholder: 'Select categories...',
        showHierarchy: true,
        showCounts: true,
        maxSelections: 10,
        enableSearch: true,
      },
      'status': {
        data,
        placeholder: 'Select status...',
        showCounts: true,
        showIcons: true,
      },
      'supplier': {
        data,
        placeholder: 'Select suppliers...',
        showCounts: true,
        showCountry: true,
        showContact: false,
        maxSelections: 10,
        enableSearch: true,
      },
      'stock': {
        data,
        placeholder: 'Select stock levels...',
        showCounts: true,
        showIcons: true,
      },
      'column': {
        data,
        showClearButton: true,
        showApplyButton: false,
        debounceMs: 300,
      },
    };
    
    return defaultProps[type] || { data };
  },

  // Format filter value for display
  formatFilterValue: (value: any, type: string): string => {
    if (value === null || value === undefined || value === '') {
      return 'All';
    }
    
    if (Array.isArray(value)) {
      return value.length === 0 ? 'All' : `${value.length} selected`;
    }
    
    if (typeof value === 'object' && value.min !== undefined && value.max !== undefined) {
      const min = value.min !== null ? value.min : '∞';
      const max = value.max !== null ? value.max : '∞';
      return `${min} - ${max}`;
    }
    
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    
    return String(value);
  },

  // Get filter icon by type
  getFilterIcon: (type: string): string => {
    const iconMap: Record<string, string> = {
      'global-search': 'search',
      'category': 'table-cells',
      'status': 'check-circle',
      'supplier': 'user',
      'stock': 'chart-bar',
      'column': 'columns',
    };
    
    return iconMap[type] || 'filter';
  },

  // Get filter color by type
  getFilterColor: (type: string): string => {
    const colorMap: Record<string, string> = {
      'global-search': 'blue',
      'category': 'green',
      'status': 'purple',
      'supplier': 'orange',
      'stock': 'red',
      'column': 'gray',
    };
    
    return colorMap[type] || 'gray';
  },
};

// Default filter configurations
export const defaultFilterViewConfigs = {
  // Global search
  globalSearch: {
    placeholder: 'Search across all columns...',
    showSuggestions: true,
    showHistory: true,
    showClearButton: true,
    showResultsCount: true,
    debounceMs: 300,
    minSearchLength: 2,
    maxSuggestions: 8,
  },

  // Category filter
  categoryFilter: {
    placeholder: 'Select categories...',
    showHierarchy: true,
    showCounts: true,
    maxSelections: 10,
    enableSearch: true,
  },

  // Status filter
  statusFilter: {
    placeholder: 'Select status...',
    showCounts: true,
    showIcons: true,
  },

  // Supplier filter
  supplierFilter: {
    placeholder: 'Select suppliers...',
    showCounts: true,
    showCountry: true,
    showContact: false,
    maxSelections: 10,
    enableSearch: true,
  },

  // Stock filter
  stockFilter: {
    placeholder: 'Select stock levels...',
    showCounts: true,
    showIcons: true,
  },

  // Column filter
  columnFilter: {
    showClearButton: true,
    showApplyButton: false,
    debounceMs: 300,
  },

  // Filter toolbar
  filterToolbar: {
    showGlobalSearch: true,
    showCategoryFilter: true,
    showStatusFilter: true,
    showSupplierFilter: true,
    showStockFilter: true,
    showFilterActions: true,
    showFilterSummary: true,
    collapsed: false,
    enablePresets: true,
  },

  // Active filters
  activeFilters: {
    showClearAll: true,
    showFilterCount: true,
    maxVisibleFilters: 10,
    collapsed: false,
  },

  // Filter presets
  filterPresets: {
    showSaveButton: true,
    showDeleteButton: true,
    showPresetDetails: true,
    maxPresets: 10,
  },
};

// Filter view constants
export const FILTER_VIEW_CONSTANTS = {
  // Filter types
  FILTER_TYPES: {
    GLOBAL_SEARCH: 'global-search',
    CATEGORY: 'category',
    STATUS: 'status',
    SUPPLIER: 'supplier',
    STOCK: 'stock',
    COLUMN: 'column',
  },

  // Filter icons
  FILTER_ICONS: {
    SEARCH: 'search',
    CATEGORY: 'table-cells',
    STATUS: 'check-circle',
    SUPPLIER: 'user',
    STOCK: 'chart-bar',
    COLUMN: 'columns',
    FILTER: 'filter',
  },

  // Filter colors
  FILTER_COLORS: {
    BLUE: 'blue',
    GREEN: 'green',
    PURPLE: 'purple',
    ORANGE: 'orange',
    RED: 'red',
    GRAY: 'gray',
  },

  // Filter sizes
  FILTER_SIZES: {
    SM: 'sm',
    MD: 'md',
    LG: 'lg',
  },

  // Filter states
  FILTER_STATES: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    LOADING: 'loading',
    ERROR: 'error',
  },
};

// Export everything as default for convenience
export default {
  GlobalSearch,
  CategoryFilter,
  StatusFilter,
  SupplierFilter,
  StockFilter,
  ColumnFilter,
  FilterToolbar,
  ActiveFilters,
  FilterPresets,
  createFilterComponents,
  filterViewUtils,
  defaultFilterViewConfigs,
  FILTER_VIEW_CONSTANTS,
};

