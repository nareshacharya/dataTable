import React, { useState } from 'react';
import { DataTable } from './table/DataTable';
import { Button } from './components/Button';
import { Icon } from './components/Icon';
import { useTable } from '../controllers/table';
import { getFeaturesConfig } from '../config/features';
import { exportToCSV, exportToJSON } from '../utils/tableUtils';

interface IngredientTableDemoProps {
  className?: string;
}

export const IngredientTableDemo: React.FC<IngredientTableDemoProps> = ({
  className = '',
}) => {
  const [showExtendedColumns, setShowExtendedColumns] = useState(false);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  
  const featureConfig = getFeaturesConfig('development');

  // Initialize table with options
  const {
    table,
    isLoading,
    error,
    data,
    totalRows,
    refreshData,
    resetTable,
  } = useTable({
    enableSorting: featureConfig.table.enableSorting,
    enableFiltering: featureConfig.table.enableFiltering,
    enablePagination: featureConfig.table.enablePagination,
    enableRowSelection: featureConfig.table.enableRowSelection,
    enableColumnVisibility: featureConfig.table.enableColumnVisibility,
    pageSize: featureConfig.table.defaultPageSize || 10,
  });

  // Handle row selection
  const handleRowSelection = (rowIds: Set<string>) => {
    setSelectedRows(rowIds);
  };

  // Handle row click
  const handleRowClick = (ingredient: any) => {
    console.log('Row clicked:', ingredient);
  };

  // Handle row double click
  const handleRowDoubleClick = (ingredient: any) => {
    console.log('Row double clicked:', ingredient);
  };

  // Export functions
  const handleExportCSV = () => {
    const selectedData = selectedRows.size > 0 
      ? data.filter(item => selectedRows.has(item.id))
      : data;
    exportToCSV(selectedData, 'ingredients.csv');
  };

  const handleExportJSON = () => {
    const selectedData = selectedRows.size > 0 
      ? data.filter(item => selectedRows.has(item.id))
      : data;
    exportToJSON(selectedData, 'ingredients.json');
  };

  // Toggle extended columns
  const toggleExtendedColumns = () => {
    setShowExtendedColumns(!showExtendedColumns);
  };

  // Get selected rows info
  const selectedCount = selectedRows.size;
  const totalCount = data.length;

  return (
    <div className={`ingredient-table-demo ${className}`}>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Ingredient Data Table
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              A comprehensive table showcasing ingredient data with TanStack Table v8
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleExtendedColumns}
              className={showExtendedColumns ? 'bg-blue-50 border-blue-200' : ''}
            >
              <Icon name="columns" className="h-4 w-4 mr-2" />
              {showExtendedColumns ? 'Hide Extended' : 'Show Extended'}
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={refreshData}
              disabled={isLoading}
            >
              <Icon name="arrow-clockwise" className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={resetTable}
            >
              <Icon name="arrow-path" className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-4 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <Icon name="chart-bar" className="h-5 w-5 text-blue-500 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-500">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{totalCount}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <Icon name="check-circle" className="h-5 w-5 text-green-500 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-500">Selected</p>
              <p className="text-2xl font-bold text-gray-900">{selectedCount}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <Icon name="table-cells" className="h-5 w-5 text-purple-500 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-500">Columns</p>
              <p className="text-2xl font-bold text-gray-900">
                {table.getAllColumns().length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <Icon name="clock" className="h-5 w-5 text-orange-500 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-500">Status</p>
              <p className="text-2xl font-bold text-gray-900">
                {isLoading ? 'Loading' : 'Ready'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Export Actions */}
      {(selectedCount > 0 || totalCount > 0) && (
        <div className="mb-4 flex items-center justify-between bg-gray-50 p-3 rounded-lg">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">
              {selectedCount > 0 
                ? `${selectedCount} of ${totalCount} items selected`
                : `${totalCount} items available`
              }
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              disabled={isLoading}
            >
              <Icon name="document-arrow-down" className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
            
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportJSON}
              disabled={isLoading}
            >
              <Icon name="document-arrow-down" className="h-4 w-4 mr-2" />
              Export JSON
            </Button>
          </div>
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <DataTable
          table={table}
          isLoading={isLoading}
          error={error}
          data={data}
          onRefresh={refreshData}
          onRetry={refreshData}
          showFooter={true}
          showHeader={true}
          loadingRows={8}
        />
      </div>

      {/* Feature Info */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-sm font-medium text-blue-900 mb-2">Table Features</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          <div className="flex items-center">
            <Icon 
              name={featureConfig.table.enableSorting ? "check-circle" : "x-circle"} 
              className={`h-3 w-3 mr-1 ${featureConfig.table.enableSorting ? "text-green-500" : "text-red-500"}`} 
            />
            Sorting
          </div>
          <div className="flex items-center">
            <Icon 
              name={featureConfig.table.enableFiltering ? "check-circle" : "x-circle"} 
              className={`h-3 w-3 mr-1 ${featureConfig.table.enableFiltering ? "text-green-500" : "text-red-500"}`} 
            />
            Filtering
          </div>
          <div className="flex items-center">
            <Icon 
              name={featureConfig.table.enablePagination ? "check-circle" : "x-circle"} 
              className={`h-3 w-3 mr-1 ${featureConfig.table.enablePagination ? "text-green-500" : "text-red-500"}`} 
            />
            Pagination
          </div>
          <div className="flex items-center">
            <Icon 
              name={featureConfig.table.enableRowSelection ? "check-circle" : "x-circle"} 
              className={`h-3 w-3 mr-1 ${featureConfig.table.enableRowSelection ? "text-green-500" : "text-red-500"}`} 
            />
            Selection
          </div>
          <div className="flex items-center">
            <Icon 
              name={featureConfig.table.enableColumnVisibility ? "check-circle" : "x-circle"} 
              className={`h-3 w-3 mr-1 ${featureConfig.table.enableColumnVisibility ? "text-green-500" : "text-red-500"}`} 
            />
            Column Visibility
          </div>
          <div className="flex items-center">
            <Icon 
              name={featureConfig.data.useMockData ? "check-circle" : "x-circle"} 
              className={`h-3 w-3 mr-1 ${featureConfig.data.useMockData ? "text-green-500" : "text-red-500"}`} 
            />
            Mock Data
          </div>
          <div className="flex items-center">
            <Icon 
              name={featureConfig.table.showExtendedColumns ? "check-circle" : "x-circle"} 
              className={`h-3 w-3 mr-1 ${featureConfig.table.showExtendedColumns ? "text-green-500" : "text-red-500"}`} 
            />
            Extended Columns
          </div>
          <div className="flex items-center">
            <Icon 
              name="check-circle" 
              className="h-3 w-3 mr-1 text-green-500" 
            />
            TanStack Table v8
          </div>
        </div>
      </div>
    </div>
  );
};
