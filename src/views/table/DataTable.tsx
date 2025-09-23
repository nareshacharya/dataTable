import React from 'react';
import { Table } from '@tanstack/react-table';
import { Ingredient } from '../../models/ingredient';
import { Loading } from '../components/Loading';
import { Button } from '../components/Button';
import { TableHeader } from './TableHeader';
import { TableBody } from './TableBody';
import { TableFooter } from './TableFooter';
import { TableLoadingStates } from './TableLoadingStates';
import { TableErrorStates } from './TableErrorStates';
import { TableEmptyStates } from './TableEmptyStates';

interface DataTableProps {
  table: Table<Ingredient>;
  isLoading?: boolean;
  error?: string | null;
  data: Ingredient[];
  onRefresh?: () => void;
  onRetry?: () => void;
  showFooter?: boolean;
  showHeader?: boolean;
  className?: string;
  loadingRows?: number;
}

export const DataTable: React.FC<DataTableProps> = ({
  table,
  isLoading = false,
  error = null,
  data,
  onRefresh,
  onRetry,
  showFooter = true,
  showHeader = true,
  className = '',
  loadingRows = 5,
}) => {
  // Show loading state
  if (isLoading && data.length === 0) {
    return (
      <div className={`data-table ${className}`}>
        {showHeader && (
          <div className="table-header bg-gray-50 border-b">
            <div className="px-4 py-3">
              <div className="h-6 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        )}
        <TableLoadingStates rows={loadingRows} columns={table.getAllColumns().length} />
        {showFooter && (
          <div className="table-footer bg-gray-50 border-t">
            <div className="px-4 py-3">
              <div className="h-4 bg-gray-200 rounded animate-pulse w-32"></div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className={`data-table ${className}`}>
        <TableErrorStates 
          error={error}
          onRetry={onRetry}
          onRefresh={onRefresh}
        />
      </div>
    );
  }

  // Show empty state
  if (!isLoading && data.length === 0) {
    return (
      <div className={`data-table ${className}`}>
        <TableEmptyStates 
          onRefresh={onRefresh}
          hasFilters={table.getState().columnFilters.length > 0}
          onClearFilters={() => table.resetColumnFilters()}
        />
      </div>
    );
  }

  return (
    <div className={`data-table ${className}`}>
      <div className="table-container overflow-hidden border border-gray-200 rounded-lg bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            {showHeader && (
              <TableHeader table={table} />
            )}
            <TableBody 
              table={table} 
              isLoading={isLoading}
              loadingRows={loadingRows}
            />
          </table>
        </div>
        {showFooter && (
          <TableFooter table={table} />
        )}
      </div>
      
      {/* Refresh button for loading states */}
      {isLoading && data.length > 0 && (
        <div className="mt-4 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={onRefresh}
            disabled={true}
            className="opacity-50"
          >
            <Loading size="sm" className="mr-2" />
            Loading...
          </Button>
        </div>
      )}
    </div>
  );
};


