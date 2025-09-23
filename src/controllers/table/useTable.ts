import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  Table,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  RowSelectionState,
  PaginationState,
} from '@tanstack/react-table';
import { useTableState } from './useTableState';
import { useTableData } from './useTableData';
import { useColumns } from './useColumns';
import { Ingredient } from '../../models';

interface UseTableOptions {
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  enableRowSelection?: boolean;
  enableColumnVisibility?: boolean;
  pageSize?: number;
  initialSorting?: SortingState;
  initialFilters?: ColumnFiltersState;
  initialColumnVisibility?: VisibilityState;
  initialRowSelection?: RowSelectionState;
}

interface UseTableReturn {
  table: Table<Ingredient>;
  isLoading: boolean;
  error: string | null;
  data: Ingredient[];
  totalRows: number;
  sorting: SortingState;
  setSorting: (sorting: SortingState) => void;
  columnFilters: ColumnFiltersState;
  setColumnFilters: (filters: ColumnFiltersState) => void;
  columnVisibility: VisibilityState;
  setColumnVisibility: (visibility: VisibilityState) => void;
  rowSelection: RowSelectionState;
  setRowSelection: (selection: RowSelectionState) => void;
  pagination: PaginationState;
  setPagination: (pagination: PaginationState) => void;
  resetTable: () => void;
  refreshData: () => Promise<void>;
}

export const useTable = (options: UseTableOptions = {}): UseTableReturn => {
  const {
    enableSorting = true,
    enableFiltering = true,
    enablePagination = true,
    enableRowSelection = false,
    enableColumnVisibility = true,
    pageSize = 10,
    initialSorting = [],
    initialFilters = [],
    initialColumnVisibility = {},
    initialRowSelection = {},
  } = options;

  // Get table state management
  // Get data and loading states
  const { data, isLoading, error, totalRows, refreshData } = useTableData();

  // Get table state
  const {
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    columnVisibility,
    setColumnVisibility,
    rowSelection,
    setRowSelection,
    pagination,
    setPagination,
    resetTable,
  } = useTableState({
    initialSorting,
    initialFilters,
    initialColumnVisibility,
    initialRowSelection,
    pageSize,
    data,
  });

  // Get column definitions
  const { columns } = useColumns();

  // Create table instance
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting: enableSorting ? sorting : undefined,
      columnFilters: enableFiltering ? columnFilters : undefined,
      columnVisibility: enableColumnVisibility ? columnVisibility : undefined,
      rowSelection: enableRowSelection ? rowSelection : undefined,
      pagination: enablePagination ? pagination : undefined,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: false,
    pageCount: Math.ceil(totalRows / pageSize),
  });

  const resetTableState = () => {
    resetTable();
    refreshData();
  };

  return {
    table,
    isLoading,
    error,
    data,
    totalRows,
    sorting,
    setSorting,
    columnFilters,
    setColumnFilters,
    columnVisibility,
    setColumnVisibility,
    rowSelection,
    setRowSelection,
    pagination,
    setPagination,
    resetTable: resetTableState,
    refreshData,
  };
};
