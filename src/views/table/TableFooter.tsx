import React from 'react';
import { Table } from '@tanstack/react-table';
import { Ingredient } from '../../models/ingredient';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';

interface TableFooterProps {
  table: Table<Ingredient>;
  className?: string;
  showPagination?: boolean;
  showRowCount?: boolean;
  showPageSize?: boolean;
}

export const TableFooter: React.FC<TableFooterProps> = ({
  table,
  className = '',
  showPagination = true,
  showRowCount = true,
  showPageSize = true,
}) => {
  const {
    getCanPreviousPage,
    getCanNextPage,
    getPageCount,
    getState,
    setPageIndex,
    setPageSize,
    previousPage,
    nextPage,
    getRowModel,
  } = table;

  const { pageIndex, pageSize } = getState().pagination;
  const totalRows = getRowModel().rows.length;
  const startRow = pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, totalRows);

  const pageCount = getPageCount();
  const canPreviousPage = getCanPreviousPage();
  const canNextPage = getCanNextPage();

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(0, pageIndex - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(pageCount - 1, startPage + maxVisiblePages - 1);

    // Adjust start page if we're near the end
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(0, endPage - maxVisiblePages + 1);
    }

    // First page button
    if (startPage > 0) {
      buttons.push(
        <Button
          key="first"
          variant="outline"
          size="sm"
          onClick={() => setPageIndex(0)}
          disabled={!canPreviousPage}
          className="mr-1"
        >
          <Icon name="chevron-double-left" className="h-4 w-4" />
        </Button>
      );
    }

    // Previous page button
    buttons.push(
      <Button
        key="previous"
        variant="outline"
        size="sm"
        onClick={previousPage}
        disabled={!canPreviousPage}
        className="mr-1"
      >
        <Icon name="chevron-left" className="h-4 w-4" />
      </Button>
    );

    // Page number buttons
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <Button
          key={i}
          variant={i === pageIndex ? "primary" : "outline"}
          size="sm"
          onClick={() => setPageIndex(i)}
          className="mr-1"
        >
          {i + 1}
        </Button>
      );
    }

    // Next page button
    buttons.push(
      <Button
        key="next"
        variant="outline"
        size="sm"
        onClick={nextPage}
        disabled={!canNextPage}
        className="mr-1"
      >
        <Icon name="chevron-right" className="h-4 w-4" />
      </Button>
    );

    // Last page button
    if (endPage < pageCount - 1) {
      buttons.push(
        <Button
          key="last"
          variant="outline"
          size="sm"
          onClick={() => setPageIndex(pageCount - 1)}
          disabled={!canNextPage}
        >
          <Icon name="chevron-double-right" className="h-4 w-4" />
        </Button>
      );
    }

    return buttons;
  };

  return (
    <div className={`table-footer bg-gray-50 border-t border-gray-200 ${className}`}>
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Row count and page info */}
          <div className="flex items-center space-x-4">
            {showRowCount && (
              <div className="text-sm text-gray-700">
                Showing {startRow} to {endRow} of {totalRows} results
              </div>
            )}
            
            {showPageSize && (
              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-700">Rows per page:</label>
                <select
                  value={pageSize}
                  onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                  className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {[5, 10, 20, 50, 100].map(size => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Pagination controls */}
          {showPagination && pageCount > 1 && (
            <div className="flex items-center space-x-1">
              {renderPaginationButtons()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


