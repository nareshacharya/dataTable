import React from 'react';
import { Row } from '@tanstack/react-table';
import { Ingredient } from '../../models/ingredient';
import { TableCell } from './TableCell';

interface TableRowProps {
  row: Row<Ingredient>;
  isLoading?: boolean;
  className?: string;
  onRowClick?: (row: Ingredient) => void;
  onRowDoubleClick?: (row: Ingredient) => void;
}

export const TableRow: React.FC<TableRowProps> = ({
  row,
  isLoading = false,
  className = '',
  onRowClick,
  onRowDoubleClick,
}) => {
  const isSelected = row.getIsSelected();
  const isHovered = row.getIsHovered();

  const handleClick = () => {
    if (onRowClick && !isLoading) {
      onRowClick(row.original);
    }
  };

  const handleDoubleClick = () => {
    if (onRowDoubleClick && !isLoading) {
      onRowDoubleClick(row.original);
    }
  };

  const rowClasses = `
    ${isSelected ? 'bg-blue-50 border-blue-200' : ''}
    ${isHovered ? 'bg-gray-50' : ''}
    ${onRowClick ? 'cursor-pointer hover:bg-gray-50' : ''}
    ${isLoading ? 'opacity-50' : ''}
    transition-colors duration-150
    ${className}
  `;

  return (
    <tr
      className={rowClasses}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={() => row.getToggleSelectedHandler()(true)}
      onMouseLeave={() => row.getToggleSelectedHandler()(false)}
    >
      {row.getVisibleCells().map(cell => (
        <TableCell
          key={cell.id}
          cell={cell}
          isLoading={isLoading}
        />
      ))}
    </tr>
  );
};


