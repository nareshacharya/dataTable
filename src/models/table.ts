/**
 * Table Data Models
 * 
 * This file defines table-specific models including column definitions, table state,
 * configuration options, and all table-related interfaces. It extends the existing
 * table types in types/index.ts with more detailed models for TanStack Table integration.
 */

import type { ReactNode } from 'react';

// Column types enum
export enum TableColumnType {
  TEXT = 'text',
  NUMBER = 'number',
  CURRENCY = 'currency',
  PERCENTAGE = 'percentage',
  DATE = 'date',
  EMAIL = 'email',
  URL = 'url',
  BOOLEAN = 'boolean',
  BADGE = 'badge',
}

// Basic table column interface
export interface TableColumn {
  id: string;
  title: string;
  accessorKey: string;
  type: TableColumnType;
  width?: number;
  sortable?: boolean;
  hideable?: boolean;
  group?: string;
  description?: string;
  decimalPlaces?: number;
}

// Table column group interface
export interface TableColumnGroup {
  id: string;
  title: string;
  description?: string;
  order: number;
}

// Extended column definition with advanced features
export interface AdvancedTableColumn<T = any> {
  id: string;
  header: string | ReactNode;
  accessorKey?: keyof T;
  accessorFn?: (row: T) => any;
  cell?: (info: { 
    getValue: () => any; 
    row: { original: T; index: number }; 
    column: AdvancedTableColumn<T>;
    table: TableInstance<T>;
  }) => ReactNode;
  
  // Display properties
  sortable?: boolean;
  filterable?: boolean;
  resizable?: boolean;
  reorderable?: boolean;
  hideable?: boolean;
  pinned?: 'left' | 'right' | false;
  
  // Sizing
  width?: number | string;
  minWidth?: number;
  maxWidth?: number;
  size?: number;
  
  // Grouping
  groupable?: boolean;
  aggregationFn?: 'sum' | 'count' | 'mean' | 'min' | 'max' | 'custom';
  customAggregationFn?: (values: any[]) => any;
  
  // Filtering
  filterFn?: 'equals' | 'includes' | 'startsWith' | 'endsWith' | 'contains' | 'custom';
  customFilterFn?: (row: T, columnId: string, filterValue: any) => boolean;
  
  // Sorting
  sortingFn?: 'alphanumeric' | 'datetime' | 'basic' | 'custom';
  customSortingFn?: (rowA: T, rowB: T, columnId: string) => number;
  
  // Validation
  required?: boolean;
  validation?: {
    type: 'string' | 'number' | 'email' | 'url' | 'date' | 'custom';
    min?: number;
    max?: number;
    pattern?: RegExp;
    customValidator?: (value: any) => boolean;
    errorMessage?: string;
  };
  
  // Metadata
  description?: string;
  tooltip?: string;
  category?: string;
  tags?: string[];
  
  // Styling
  className?: string;
  headerClassName?: string;
  cellClassName?: string;
  
  // Custom properties
  meta?: Record<string, any>;
}

// Extended table configuration
export interface AdvancedTableConfig<T = any> {
  // Core features
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  enableSelection?: boolean;
  enableVirtualization?: boolean;
  enableColumnResizing?: boolean;
  enableColumnReordering?: boolean;
  enableRowGrouping?: boolean;
  enableColumnGrouping?: boolean;
  enableInlineEditing?: boolean;
  enableBulkOperations?: boolean;
  
  // Pagination
  pageSize?: number;
  pageSizeOptions?: number[];
  showPageSizeSelector?: boolean;
  
  // Selection
  selectionMode?: 'single' | 'multiple' | 'none';
  selectAllMode?: 'page' | 'all';
  
  // Virtualization
  virtualScrolling?: boolean;
  virtualScrollingThreshold?: number;
  
  // Performance
  enableCaching?: boolean;
  cacheSize?: number;
  enableLazyLoading?: boolean;
  
  // UI
  showHeader?: boolean;
  showFooter?: boolean;
  showBorders?: boolean;
  showStripes?: boolean;
  showHover?: boolean;
  
  // Styling
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  footerClassName?: string;
  rowClassName?: string | ((row: T, index: number) => string);
  
  // Events
  onRowClick?: (row: T, event: React.MouseEvent) => void;
  onRowDoubleClick?: (row: T, event: React.MouseEvent) => void;
  onRowContextMenu?: (row: T, event: React.MouseEvent) => void;
  onSelectionChange?: (selectedRows: T[], selectedRowIds: string[]) => void;
  onSortingChange?: (sorting: SortingState) => void;
  onFilteringChange?: (filters: ColumnFiltersState) => void;
  onPaginationChange?: (pagination: PaginationState) => void;
  
  // Custom renderers
  emptyStateRenderer?: () => ReactNode;
  loadingRenderer?: () => ReactNode;
  errorRenderer?: (error: string) => ReactNode;
  
  // Accessibility
  ariaLabel?: string;
  role?: string;
  
  // Custom properties
  meta?: Record<string, any>;
}

// Extended table state
export interface AdvancedTableState<T = any> {
  // Core state
  sorting: SortingState;
  filtering: ColumnFiltersState;
  pagination: PaginationState;
  selection: RowSelectionState;
  
  // Advanced state
  columnVisibility: VisibilityState;
  columnOrder: string[];
  columnSizing: ColumnSizingState;
  columnPinning: ColumnPinningState;
  rowGrouping: GroupingState;
  columnGrouping: GroupingState;
  
  // UI state
  expanded: ExpandedState;
  hoveredRow?: string;
  focusedCell?: { rowId: string; columnId: string };
  
  // Custom state
  customState?: Record<string, any>;
}

// TanStack Table state types
export interface SortingState {
  id: string;
  desc: boolean;
}

export interface ColumnFiltersState {
  id: string;
  value: any;
}

export interface PaginationState {
  pageIndex: number;
  pageSize: number;
}

export interface RowSelectionState {
  [key: string]: boolean;
}

export interface VisibilityState {
  [key: string]: boolean;
}

export interface ColumnSizingState {
  [key: string]: number;
}

export interface ColumnPinningState {
  left?: string[];
  right?: string[];
}

export interface GroupingState {
  [key: string]: boolean;
}

export interface ExpandedState {
  [key: string]: boolean;
}

// Table instance interface
export interface TableInstance<T = any> {
  // Core properties
  data: T[];
  columns: AdvancedTableColumn<T>[];
  config: AdvancedTableConfig<T>;
  state: AdvancedTableState<T>;
  
  // Computed properties
  sortedData: T[];
  filteredData: T[];
  paginatedData: T[];
  selectedRows: T[];
  selectedRowIds: string[];
  
  // Methods
  setSorting: (sorting: SortingState) => void;
  setFiltering: (filters: ColumnFiltersState) => void;
  setPagination: (pagination: PaginationState) => void;
  setSelection: (selection: RowSelectionState) => void;
  setColumnVisibility: (visibility: VisibilityState) => void;
  setColumnOrder: (order: string[]) => void;
  setColumnSizing: (sizing: ColumnSizingState) => void;
  setColumnPinning: (pinning: ColumnPinningState) => void;
  setRowGrouping: (grouping: GroupingState) => void;
  setColumnGrouping: (grouping: GroupingState) => void;
  setExpanded: (expanded: ExpandedState) => void;
  
  // Utility methods
  resetState: () => void;
  exportData: (format: 'csv' | 'json' | 'excel') => void;
  refresh: () => void;
  
  // Custom methods
  customMethods?: Record<string, (...args: any[]) => any>;
}

// Table action types
export type TableAction<T = any> = 
  | { type: 'SET_SORTING'; payload: SortingState }
  | { type: 'SET_FILTERING'; payload: ColumnFiltersState }
  | { type: 'SET_PAGINATION'; payload: PaginationState }
  | { type: 'SET_SELECTION'; payload: RowSelectionState }
  | { type: 'SET_COLUMN_VISIBILITY'; payload: VisibilityState }
  | { type: 'SET_COLUMN_ORDER'; payload: string[] }
  | { type: 'SET_COLUMN_SIZING'; payload: ColumnSizingState }
  | { type: 'SET_COLUMN_PINNING'; payload: ColumnPinningState }
  | { type: 'SET_ROW_GROUPING'; payload: GroupingState }
  | { type: 'SET_COLUMN_GROUPING'; payload: GroupingState }
  | { type: 'SET_EXPANDED'; payload: ExpandedState }
  | { type: 'RESET_STATE' }
  | { type: 'CUSTOM_ACTION'; payload: { type: string; data: any } };

// Table reducer
export type TableReducer<T = any> = (state: AdvancedTableState<T>, action: TableAction<T>) => AdvancedTableState<T>;

// Table context
export interface TableContext<T = any> {
  table: TableInstance<T>;
  dispatch: (action: TableAction<T>) => void;
}

// Column group definition
export interface ColumnGroup<T = any> {
  id: string;
  header: string | ReactNode;
  columns: AdvancedTableColumn<T>[];
  pinned?: 'left' | 'right' | false;
  className?: string;
  headerClassName?: string;
}

// Table toolbar configuration
export interface TableToolbarConfig {
  showSearch?: boolean;
  showFilters?: boolean;
  showColumnSelector?: boolean;
  showExport?: boolean;
  showImport?: boolean;
  showRefresh?: boolean;
  showSettings?: boolean;
  customActions?: Array<{
    id: string;
    label: string;
    icon?: ReactNode;
    onClick: () => void;
    disabled?: boolean;
  }>;
}

// Table export configuration
export interface TableExportConfig {
  formats: Array<'csv' | 'json' | 'excel' | 'pdf'>;
  filename?: string;
  includeHeaders?: boolean;
  includeSelection?: boolean;
  customFields?: string[];
  customFormatter?: (data: any[]) => any[];
}

// Table import configuration
export interface TableImportConfig {
  formats: Array<'csv' | 'json' | 'excel'>;
  maxFileSize?: number;
  validateData?: boolean;
  onImport?: (data: any[]) => Promise<any[]>;
  onError?: (error: Error) => void;
}

// Table validation rules
export interface TableValidationRule<T = any> {
  id: string;
  columnId?: string;
  condition: (row: T, allData: T[]) => boolean;
  message: string;
  severity: 'error' | 'warning' | 'info';
}

// Table performance metrics
export interface TablePerformanceMetrics {
  renderTime: number;
  dataProcessingTime: number;
  memoryUsage: number;
  rowCount: number;
  columnCount: number;
  lastUpdated: Date;
}

// Table accessibility configuration
export interface TableAccessibilityConfig {
  ariaLabel: string;
  ariaDescription?: string;
  role: string;
  keyboardNavigation: boolean;
  screenReaderSupport: boolean;
  highContrast: boolean;
  focusManagement: boolean;
}

// Extended table props
export interface AdvancedTableProps<T = any> {
  data: T[];
  columns: AdvancedTableColumn<T>[];
  config?: AdvancedTableConfig<T>;
  loading?: boolean;
  error?: string | null;
  className?: string;
  
  // Advanced props
  initialState?: Partial<AdvancedTableState<T>>;
  onStateChange?: (state: AdvancedTableState<T>) => void;
  validationRules?: TableValidationRule<T>[];
  toolbarConfig?: TableToolbarConfig;
  exportConfig?: TableExportConfig;
  importConfig?: TableImportConfig;
  accessibilityConfig?: TableAccessibilityConfig;
  
  // Performance
  enablePerformanceMonitoring?: boolean;
  performanceThreshold?: number;
  
  // Custom renderers
  customRenderers?: {
    emptyState?: () => ReactNode;
    loading?: () => ReactNode;
    error?: (error: string) => ReactNode;
    toolbar?: () => ReactNode;
    footer?: () => ReactNode;
  };
}

// Export all types
export type {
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
};
