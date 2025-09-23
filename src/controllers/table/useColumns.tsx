import React, { useMemo } from 'react';
import { ColumnDef } from '@tanstack/react-table';
import { Ingredient } from '../../models/ingredient';
import { TableColumn, TableColumnType, TableColumnGroup } from '../../models/table';
import { formatCurrency, formatDate, formatNumber, formatPercentage } from '../../utils/formatters';
import { getFeaturesConfig } from '../../config/features';
import { getLocalizedText } from '../../localization';
import { useColumnFilters } from '../filters';

interface UseColumnsOptions {
  includeAllColumns?: boolean;
  columnGroups?: TableColumnGroup[];
  customColumns?: TableColumn[];
  enableColumnOrdering?: boolean;
  enableColumnResizing?: boolean;
  enableColumnVisibility?: boolean;
  enableFiltering?: boolean;
  enableSearch?: boolean;
}

interface UseColumnsReturn {
  columns: ColumnDef<Ingredient>[];
  visibleColumns: ColumnDef<Ingredient>[];
  hiddenColumns: ColumnDef<Ingredient>[];
  columnGroups: TableColumnGroup[];
  toggleColumnVisibility: (columnId: string) => void;
  resetColumnVisibility: () => void;
  columnFilters: any;
}

export const useColumns = (options: UseColumnsOptions = {}): UseColumnsReturn => {
  const {
    includeAllColumns = false,
    columnGroups = [],
    customColumns = [],
    enableColumnOrdering = true,
    enableColumnResizing = true,
    enableColumnVisibility = true,
    enableFiltering = true,
    enableSearch = true,
  } = options;

  const featureConfig = getFeaturesConfig();
  
  // Get column filters if filtering is enabled
  const columnFilters = enableFiltering ? useColumnFilters() : null;

  // Define default column groups
  const defaultColumnGroups: TableColumnGroup[] = [
    {
      id: 'basic',
      title: getLocalizedText('table.columns.basic'),
      description: getLocalizedText('table.columns.basicDescription'),
      order: 1,
    },
    {
      id: 'nutritional',
      title: getLocalizedText('table.columns.nutritional'),
      description: getLocalizedText('table.columns.nutritionalDescription'),
      order: 2,
    },
    {
      id: 'supplier',
      title: getLocalizedText('table.columns.supplier'),
      description: getLocalizedText('table.columns.supplierDescription'),
      order: 3,
    },
    {
      id: 'quality',
      title: getLocalizedText('table.columns.quality'),
      description: getLocalizedText('table.columns.qualityDescription'),
      order: 4,
    },
    {
      id: 'technical',
      title: getLocalizedText('table.columns.technical'),
      description: getLocalizedText('table.columns.technicalDescription'),
      order: 5,
    },
  ];

  // Define core columns that should always be visible
  const coreColumns: ColumnDef<Ingredient>[] = [
    {
      id: 'id',
      header: getLocalizedText('table.columns.id'),
      accessorKey: 'id',
      cell: ({ getValue }) => <span className="font-mono text-sm">{getValue<string>()}</span>,
      enableSorting: true,
      enableHiding: false,
      size: 80,
      meta: {
        type: TableColumnType.TEXT,
        group: 'basic',
        description: getLocalizedText('table.columns.idDescription'),
        filterable: enableFiltering,
        searchable: enableSearch,
      },
    },
    {
      id: 'name',
      header: getLocalizedText('table.columns.name'),
      accessorKey: 'name',
      cell: ({ getValue }) => <span className="font-medium">{getValue<string>()}</span>,
      enableSorting: true,
      enableHiding: false,
      size: 200,
      meta: {
        type: TableColumnType.TEXT,
        group: 'basic',
        description: getLocalizedText('table.columns.nameDescription'),
        filterable: enableFiltering,
        searchable: enableSearch,
      },
    },
    {
      id: 'category',
      header: getLocalizedText('table.columns.category'),
      accessorKey: 'category',
      cell: ({ getValue }) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
          {getValue<string>()}
        </span>
      ),
      enableSorting: true,
      size: 120,
      meta: {
        type: TableColumnType.TEXT,
        group: 'basic',
        description: getLocalizedText('table.columns.categoryDescription'),
        filterable: enableFiltering,
        searchable: enableSearch,
      },
    },
    {
      id: 'price',
      header: getLocalizedText('table.columns.price'),
      accessorKey: 'price',
      cell: ({ getValue }) => (
        <span className="font-medium text-green-600">
          {formatCurrency(getValue<number>())}
        </span>
      ),
      enableSorting: true,
      size: 100,
      meta: {
        type: TableColumnType.CURRENCY,
        group: 'basic',
        description: getLocalizedText('table.columns.priceDescription'),
        filterable: enableFiltering,
        searchable: enableSearch,
      },
    },
    {
      id: 'unit',
      header: getLocalizedText('table.columns.unit'),
      accessorKey: 'unit',
      cell: ({ getValue }) => <span className="text-sm">{getValue<string>()}</span>,
      enableSorting: true,
      size: 80,
      meta: {
        type: TableColumnType.TEXT,
        group: 'basic',
        description: getLocalizedText('table.columns.unitDescription'),
        filterable: enableFiltering,
        searchable: enableSearch,
      },
    },
  ];

  // Define extended columns based on feature configuration
  const extendedColumns: ColumnDef<Ingredient>[] = useMemo(() => {
    if (!includeAllColumns && !featureConfig.table.showExtendedColumns) {
      return [];
    }

    return [
      // Nutritional Information
      {
        id: 'calories',
        header: getLocalizedText('table.columns.calories'),
        accessorKey: 'nutritionalInfo.calories',
        cell: ({ getValue }) => (
          <span className="text-sm">{formatNumber(getValue<number>())}</span>
        ),
        enableSorting: true,
        size: 80,
        meta: {
          type: TableColumnType.NUMBER,
          group: 'nutritional',
          description: getLocalizedText('table.columns.caloriesDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      {
        id: 'protein',
        header: getLocalizedText('table.columns.protein'),
        accessorKey: 'nutritionalInfo.protein',
        cell: ({ getValue }) => (
          <span className="text-sm">{formatNumber(getValue<number>(), 1)}g</span>
        ),
        enableSorting: true,
        size: 80,
        meta: {
          type: TableColumnType.NUMBER,
          group: 'nutritional',
          description: getLocalizedText('table.columns.proteinDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      {
        id: 'carbs',
        header: getLocalizedText('table.columns.carbs'),
        accessorKey: 'nutritionalInfo.carbohydrates',
        cell: ({ getValue }) => (
          <span className="text-sm">{formatNumber(getValue<number>(), 1)}g</span>
        ),
        enableSorting: true,
        size: 80,
        meta: {
          type: TableColumnType.NUMBER,
          group: 'nutritional',
          description: getLocalizedText('table.columns.carbsDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      {
        id: 'fat',
        header: getLocalizedText('table.columns.fat'),
        accessorKey: 'nutritionalInfo.fat',
        cell: ({ getValue }) => (
          <span className="text-sm">{formatNumber(getValue<number>(), 1)}g</span>
        ),
        enableSorting: true,
        size: 80,
        meta: {
          type: TableColumnType.NUMBER,
          group: 'nutritional',
          description: getLocalizedText('table.columns.fatDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      // Supplier Information
      {
        id: 'supplier',
        header: getLocalizedText('table.columns.supplier'),
        accessorKey: 'supplierInfo.name',
        cell: ({ getValue }) => <span className="text-sm">{getValue<string>()}</span>,
        enableSorting: true,
        size: 150,
        meta: {
          type: TableColumnType.TEXT,
          group: 'supplier',
          description: getLocalizedText('table.columns.supplierDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      {
        id: 'supplierContact',
        header: getLocalizedText('table.columns.supplierContact'),
        accessorKey: 'supplierInfo.contactEmail',
        cell: ({ getValue }) => (
          <a href={`mailto:${getValue<string>()}`} className="text-blue-600 hover:underline text-sm">
            {getValue<string>()}
          </a>
        ),
        enableSorting: true,
        size: 180,
        meta: {
          type: TableColumnType.EMAIL,
          group: 'supplier',
          description: getLocalizedText('table.columns.supplierContactDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      // Quality Information
      {
        id: 'qualityScore',
        header: getLocalizedText('table.columns.qualityScore'),
        accessorKey: 'qualityMetrics.overallScore',
        cell: ({ getValue }) => {
          const score = getValue<number>();
          const color = score >= 8 ? 'text-green-600' : score >= 6 ? 'text-yellow-600' : 'text-red-600';
          return (
            <span className={`font-medium ${color}`}>
              {formatNumber(score, 1)}/10
            </span>
          );
        },
        enableSorting: true,
        size: 100,
        meta: {
          type: TableColumnType.NUMBER,
          group: 'quality',
          description: getLocalizedText('table.columns.qualityScoreDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      {
        id: 'purity',
        header: getLocalizedText('table.columns.purity'),
        accessorKey: 'qualityMetrics.purity',
        cell: ({ getValue }) => (
          <span className="text-sm">{formatPercentage(getValue<number>())}</span>
        ),
        enableSorting: true,
        size: 80,
        meta: {
          type: TableColumnType.PERCENTAGE,
          group: 'quality',
          description: getLocalizedText('table.columns.purityDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      // Technical Information
      {
        id: 'shelfLife',
        header: getLocalizedText('table.columns.shelfLife'),
        accessorKey: 'technicalInfo.shelfLifeDays',
        cell: ({ getValue }) => (
          <span className="text-sm">{getValue<number>()} days</span>
        ),
        enableSorting: true,
        size: 100,
        meta: {
          type: TableColumnType.NUMBER,
          group: 'technical',
          description: getLocalizedText('table.columns.shelfLifeDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      {
        id: 'storageTemp',
        header: getLocalizedText('table.columns.storageTemp'),
        accessorKey: 'technicalInfo.storageTemperature',
        cell: ({ getValue }) => (
          <span className="text-sm">{getValue<number>()}°C</span>
        ),
        enableSorting: true,
        size: 100,
        meta: {
          type: TableColumnType.NUMBER,
          group: 'technical',
          description: getLocalizedText('table.columns.storageTempDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
      {
        id: 'lastUpdated',
        header: getLocalizedText('table.columns.lastUpdated'),
        accessorKey: 'lastUpdated',
        cell: ({ getValue }) => (
          <span className="text-sm text-gray-500">
            {formatDate(getValue<Date>())}
          </span>
        ),
        enableSorting: true,
        size: 120,
        meta: {
          type: TableColumnType.DATE,
          group: 'technical',
          description: getLocalizedText('table.columns.lastUpdatedDescription'),
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      },
    ];
  }, [includeAllColumns, featureConfig.table.showExtendedColumns, enableFiltering, enableSearch]);

  // Combine all columns
  const allColumns = useMemo(() => {
    const combined = [...coreColumns, ...extendedColumns];
    
    // Add custom columns if provided
    if (customColumns.length > 0) {
      const customColDefs = customColumns.map(col => ({
        id: col.id,
        header: col.title,
        accessorKey: col.accessorKey,
        cell: ({ getValue }) => {
          const value = getValue();
          switch (col.type) {
            case TableColumnType.CURRENCY:
              return <span className="font-medium text-green-600">{formatCurrency(value as number)}</span>;
            case TableColumnType.PERCENTAGE:
              return <span className="text-sm">{formatPercentage(value as number)}</span>;
            case TableColumnType.DATE:
              return <span className="text-sm text-gray-500">{formatDate(value as Date)}</span>;
            case TableColumnType.NUMBER:
              return <span className="text-sm">{formatNumber(value as number, col.decimalPlaces)}</span>;
            default:
              return <span className="text-sm">{String(value)}</span>;
          }
        },
        enableSorting: col.sortable !== false,
        enableHiding: col.hideable !== false,
        size: col.width || 120,
        meta: {
          type: col.type,
          group: col.group || 'custom',
          description: col.description,
          filterable: enableFiltering,
          searchable: enableSearch,
        },
      }));
      combined.push(...customColDefs);
    }

    return combined;
  }, [coreColumns, extendedColumns, customColumns, enableFiltering, enableSearch]);

  const visibleColumns = useMemo(() => {
    return allColumns.filter(col => col.meta?.group !== 'hidden');
  }, [allColumns]);

  const hiddenColumns = useMemo(() => {
    return allColumns.filter(col => col.meta?.group === 'hidden');
  }, [allColumns]);

  const finalColumnGroups = useMemo(() => {
    return [...defaultColumnGroups, ...columnGroups].sort((a, b) => a.order - b.order);
  }, [defaultColumnGroups, columnGroups]);

  const toggleColumnVisibility = (columnId: string) => {
    if (columnFilters) {
      columnFilters.toggleColumnVisibility(columnId);
    } else {
      console.log('Toggle column visibility:', columnId);
    }
  };

  const resetColumnVisibility = () => {
    if (columnFilters) {
      columnFilters.resetColumnVisibility();
    } else {
      console.log('Reset column visibility');
    }
  };

  return {
    columns: allColumns,
    visibleColumns,
    hiddenColumns,
    columnGroups: finalColumnGroups,
    toggleColumnVisibility,
    resetColumnVisibility,
    columnFilters,
  };
};
