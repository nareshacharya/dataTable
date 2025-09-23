import React from 'react';
import { Loading } from '../components/Loading';

interface TableLoadingStatesProps {
  rows?: number;
  columns?: number;
  className?: string;
  variant?: 'skeleton' | 'shimmer' | 'dots';
}

export const TableLoadingStates: React.FC<TableLoadingStatesProps> = ({
  rows = 5,
  columns = 4,
  className = '',
  variant = 'skeleton',
}) => {
  const renderSkeletonRow = (rowIndex: number) => (
    <tr key={rowIndex} className="animate-pulse">
      {Array.from({ length: columns }).map((_, colIndex) => (
        <td key={colIndex} className="px-4 py-3">
          <div className="flex items-center space-x-2">
            <div className="h-4 bg-gray-200 rounded flex-1"></div>
          </div>
        </td>
      ))}
    </tr>
  );

  const renderShimmerRow = (rowIndex: number) => (
    <tr key={rowIndex} className="relative overflow-hidden">
      {Array.from({ length: columns }).map((_, colIndex) => (
        <td key={colIndex} className="px-4 py-3">
          <div className="relative">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent"></div>
          </div>
        </td>
      ))}
    </tr>
  );

  const renderDotsRow = (rowIndex: number) => (
    <tr key={rowIndex} className="animate-pulse">
      {Array.from({ length: columns }).map((_, colIndex) => (
        <td key={colIndex} className="px-4 py-3 text-center">
          <Loading size="sm" />
        </td>
      ))}
    </tr>
  );

  const renderRow = (rowIndex: number) => {
    switch (variant) {
      case 'shimmer':
        return renderShimmerRow(rowIndex);
      case 'dots':
        return renderDotsRow(rowIndex);
      case 'skeleton':
      default:
        return renderSkeletonRow(rowIndex);
    }
  };

  return (
    <tbody className={`divide-y divide-gray-200 ${className}`}>
      {Array.from({ length: rows }).map((_, index) => renderRow(index))}
    </tbody>
  );
};


