import React from 'react';
import { Cell } from '@tanstack/react-table';
import { Ingredient } from '../../models/ingredient';
import { formatCurrency, formatDate, formatNumber, formatPercentage } from '../../utils/formatters';

interface TableCellProps {
  cell: Cell<Ingredient, unknown>;
  isLoading?: boolean;
  className?: string;
}

export const TableCell: React.FC<TableCellProps> = ({
  cell,
  isLoading = false,
  className = '',
}) => {
  const value = cell.getValue();
  const columnType = cell.column.columnDef.meta?.type;

  const renderCellContent = () => {
    if (isLoading) {
      return (
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      );
    }

    // Custom cell renderer from column definition
    if (cell.column.columnDef.cell) {
      return cell.column.columnDef.cell(cell.getContext());
    }

    // Default rendering based on column type
    if (value === null || value === undefined) {
      return <span className="text-gray-400 text-sm">—</span>;
    }

    switch (columnType) {
      case 'currency':
        return (
          <span className="font-medium text-green-600">
            {formatCurrency(value as number)}
          </span>
        );
      
      case 'percentage':
        return (
          <span className="text-sm">
            {formatPercentage(value as number)}
          </span>
        );
      
      case 'date':
        return (
          <span className="text-sm text-gray-500">
            {formatDate(value as Date)}
          </span>
        );
      
      case 'number':
        return (
          <span className="text-sm font-mono">
            {formatNumber(value as number)}
          </span>
        );
      
      case 'email':
        return (
          <a 
            href={`mailto:${value}`} 
            className="text-blue-600 hover:underline text-sm"
          >
            {value as string}
          </a>
        );
      
      case 'url':
        return (
          <a 
            href={value as string} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline text-sm truncate"
          >
            {value as string}
          </a>
        );
      
      case 'boolean':
        return (
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
            value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {value ? 'Yes' : 'No'}
          </span>
        );
      
      case 'badge':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
            {value as string}
          </span>
        );
      
      case 'text':
      default:
        return (
          <span className="text-sm text-gray-900">
            {String(value)}
          </span>
        );
    }
  };

  return (
    <td
      className={`px-4 py-3 whitespace-nowrap text-sm ${className}`}
      style={{ width: cell.column.getSize() }}
    >
      {renderCellContent()}
    </td>
  );
};


