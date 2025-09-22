import React from 'react';
import { Table } from '@tanstack/react-table';
import { Ingredient } from '../../models/ingredient';
import { TableRow } from './TableRow';
import { TableLoadingStates } from './TableLoadingStates';
import { Icon } from '../components/Icon';

interface TableBodyProps {
  table: Table<Ingredient>;
  isLoading?: boolean;
  loadingRows?: number;
  className?: string;
  onRowClick?: (row: Ingredient) => void;
  onRowDoubleClick?: (row: Ingredient) => void;
}

export const TableBody: React.FC<TableBodyProps> = ({
  table,
  isLoading = false,
  loadingRows = 5,
  className = '',
  onRowClick,
  onRowDoubleClick,
}) => {
  const rows = table.getRowModel().rows;

  // Show loading skeleton for existing data
  if (isLoading && rows.length > 0) {
    return (
      <tbody className={className}>
        {rows.map(row => (
          <TableRow
            key={row.id}
            row={row}
            onRowClick={onRowClick}
            onRowDoubleClick={onRowDoubleClick}
            isLoading={true}
          />
        ))}
      </tbody>
    );
  }

  // Show loading skeleton for no data
  if (isLoading && rows.length === 0) {
    return (
      <tbody className={className}>
        <tr>
          <td colSpan={table.getAllColumns().length} className="p-0">
            <TableLoadingStates rows={loadingRows} columns={table.getAllColumns().length} />
          </td>
        </tr>
      </tbody>
    );
  }

  // Show empty state
  if (!isLoading && rows.length === 0) {
    return (
      <tbody className={className}>
        <tr>
          <td 
            colSpan={table.getAllColumns().length} 
            className="px-4 py-8 text-center text-gray-500"
          >
            <div className="flex flex-col items-center space-y-2">
              <Icon name="inbox" className="h-8 w-8 text-gray-300" />
              <p className="text-sm">No data available</p>
            </div>
          </td>
        </tr>
      </tbody>
    );
  }

  // Render actual data rows
  return (
    <tbody className={`divide-y divide-gray-200 ${className}`}>
      {rows.map(row => (
        <TableRow
          key={row.id}
          row={row}
          onRowClick={onRowClick}
          onRowDoubleClick={onRowDoubleClick}
          isLoading={false}
        />
      ))}
    </tbody>
  );
};
