import React from 'react';
import { flexRender, Header, Table } from '@tanstack/react-table';
import { Ingredient } from '../../models/ingredient';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';

interface TableHeaderProps {
  table: Table<Ingredient>;
  className?: string;
}

interface HeaderCellProps {
  header: Header<Ingredient, unknown>;
}

const HeaderCell: React.FC<HeaderCellProps> = ({ header }) => {
  const canSort = header.column.getCanSort();
  const isSorted = header.column.getIsSorted();
  const sortDirection = header.column.getIsSorted();

  const handleSort = () => {
    if (canSort) {
      header.column.toggleSorting(sortDirection === 'asc');
    }
  };

  return (
    <th
      className={`
        px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider
        ${canSort ? 'cursor-pointer hover:bg-gray-50 select-none' : ''}
        ${header.column.columnDef.enableHiding === false ? 'relative' : ''}
      `}
      style={{ width: header.getSize() }}
      onClick={handleSort}
    >
      <div className="flex items-center space-x-2">
        <span>
          {header.isPlaceholder
            ? null
            : flexRender(header.column.columnDef.header, header.getContext())
          }
        </span>
        
        {canSort && (
          <div className="flex flex-col">
            {sortDirection === 'asc' ? (
              <Icon name="chevron-up" className="h-3 w-3 text-blue-600" />
            ) : sortDirection === 'desc' ? (
              <Icon name="chevron-down" className="h-3 w-3 text-blue-600" />
            ) : (
              <Icon name="chevron-up-down" className="h-3 w-3 text-gray-400" />
            )}
          </div>
        )}

        {header.column.getCanResize() && (
          <div
            onMouseDown={header.getResizeHandler()}
            onTouchStart={header.getResizeHandler()}
            className="absolute right-0 top-0 h-full w-1 bg-gray-200 cursor-col-resize hover:bg-gray-300"
          />
        )}
      </div>
    </th>
  );
};

export const TableHeader: React.FC<TableHeaderProps> = ({ table, className = '' }) => {
  return (
    <thead className={`bg-gray-50 ${className}`}>
      {table.getHeaderGroups().map(headerGroup => (
        <tr key={headerGroup.id} className="border-b border-gray-200">
          {headerGroup.headers.map(header => (
            <HeaderCell key={header.id} header={header} />
          ))}
        </tr>
      ))}
    </thead>
  );
};


