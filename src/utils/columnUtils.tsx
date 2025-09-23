import { ColumnDef } from '@tanstack/react-table';
import { Ingredient } from '../models/ingredient';
import { TableColumn, TableColumnType, TableColumnGroup } from '../models/table';
import { formatCurrency, formatDate, formatNumber, formatPercentage } from './formatters';
import { getLocalizedText } from '../localization';

/**
 * Utility functions for creating and managing table columns
 */

// Column type definitions
export const createTextColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => (
    <span className="text-sm text-gray-900">
      {String(getValue() || '')}
    </span>
  ),
  enableSorting: true,
  enableHiding: true,
  size: options.width || 120,
  meta: {
    type: TableColumnType.TEXT,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

export const createNumberColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => (
    <span className="text-sm font-mono">
      {formatNumber(getValue() as number, options.decimalPlaces)}
    </span>
  ),
  enableSorting: true,
  enableHiding: true,
  size: options.width || 100,
  meta: {
    type: TableColumnType.NUMBER,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

export const createCurrencyColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => (
    <span className="font-medium text-green-600">
      {formatCurrency(getValue() as number)}
    </span>
  ),
  enableSorting: true,
  enableHiding: true,
  size: options.width || 120,
  meta: {
    type: TableColumnType.CURRENCY,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

export const createPercentageColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => {
    const value = getValue() as number;
    const color = value >= 0.8 ? 'text-green-600' : value >= 0.6 ? 'text-yellow-600' : 'text-red-600';
    return (
      <span className={`text-sm font-medium ${color}`}>
        {formatPercentage(value)}
      </span>
    );
  },
  enableSorting: true,
  enableHiding: true,
  size: options.width || 100,
  meta: {
    type: TableColumnType.PERCENTAGE,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

export const createDateColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => (
    <span className="text-sm text-gray-500">
      {formatDate(getValue() as Date)}
    </span>
  ),
  enableSorting: true,
  enableHiding: true,
  size: options.width || 120,
  meta: {
    type: TableColumnType.DATE,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

export const createEmailColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => {
    const value = getValue() as string;
    return (
      <a 
        href={`mailto:${value}`} 
        className="text-blue-600 hover:underline text-sm"
      >
        {value}
      </a>
    );
  },
  enableSorting: true,
  enableHiding: true,
  size: options.width || 180,
  meta: {
    type: TableColumnType.EMAIL,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

export const createBooleanColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => {
    const value = getValue() as boolean;
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
        value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {value ? 'Yes' : 'No'}
      </span>
    );
  },
  enableSorting: true,
  enableHiding: true,
  size: options.width || 80,
  meta: {
    type: TableColumnType.BOOLEAN,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

export const createBadgeColumn = (
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => ({
  id,
  header,
  accessorKey,
  cell: ({ getValue }) => {
    const value = getValue() as string;
    const colorMap: Record<string, string> = {
      'active': 'bg-green-100 text-green-800',
      'inactive': 'bg-red-100 text-red-800',
      'pending': 'bg-yellow-100 text-yellow-800',
      'draft': 'bg-gray-100 text-gray-800',
      'published': 'bg-blue-100 text-blue-800',
      'archived': 'bg-purple-100 text-purple-800',
    };
    
    const colorClass = colorMap[value.toLowerCase()] || 'bg-gray-100 text-gray-800';
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${colorClass}`}>
        {value}
      </span>
    );
  },
  enableSorting: true,
  enableHiding: true,
  size: options.width || 100,
  meta: {
    type: TableColumnType.BADGE,
    group: options.group || 'basic',
    description: options.description || '',
  },
});

// Column group definitions
export const createColumnGroup = (
  id: string,
  title: string,
  description: string,
  order: number = 1
): TableColumnGroup => ({
  id,
  title,
  description,
  order,
});

// Default column groups
export const getDefaultColumnGroups = (): TableColumnGroup[] => [
  createColumnGroup(
    'basic',
    getLocalizedText('table.columns.basic'),
    getLocalizedText('table.columns.basicDescription'),
    1
  ),
  createColumnGroup(
    'nutritional',
    getLocalizedText('table.columns.nutritional'),
    getLocalizedText('table.columns.nutritionalDescription'),
    2
  ),
  createColumnGroup(
    'supplier',
    getLocalizedText('table.columns.supplier'),
    getLocalizedText('table.columns.supplierDescription'),
    3
  ),
  createColumnGroup(
    'quality',
    getLocalizedText('table.columns.quality'),
    getLocalizedText('table.columns.qualityDescription'),
    4
  ),
  createColumnGroup(
    'technical',
    getLocalizedText('table.columns.technical'),
    getLocalizedText('table.columns.technicalDescription'),
    5
  ),
];

// Core ingredient columns
export const getCoreIngredientColumns = (): ColumnDef<Ingredient>[] => [
  createTextColumn(
    'id',
    getLocalizedText('table.columns.id'),
    'id',
    { width: 80, group: 'basic', description: getLocalizedText('table.columns.idDescription') }
  ),
  createTextColumn(
    'name',
    getLocalizedText('table.columns.name'),
    'name',
    { width: 200, group: 'basic', description: getLocalizedText('table.columns.nameDescription') }
  ),
  createBadgeColumn(
    'category',
    getLocalizedText('table.columns.category'),
    'category',
    { width: 120, group: 'basic', description: getLocalizedText('table.columns.categoryDescription') }
  ),
  createCurrencyColumn(
    'price',
    getLocalizedText('table.columns.price'),
    'price',
    { width: 100, group: 'basic', description: getLocalizedText('table.columns.priceDescription') }
  ),
  createTextColumn(
    'unit',
    getLocalizedText('table.columns.unit'),
    'unit',
    { width: 80, group: 'basic', description: getLocalizedText('table.columns.unitDescription') }
  ),
];

// Extended ingredient columns
export const getExtendedIngredientColumns = (): ColumnDef<Ingredient>[] => [
  // Nutritional Information
  createNumberColumn(
    'calories',
    getLocalizedText('table.columns.calories'),
    'nutritionalInfo.calories',
    { width: 80, group: 'nutritional', description: getLocalizedText('table.columns.caloriesDescription') }
  ),
  createNumberColumn(
    'protein',
    getLocalizedText('table.columns.protein'),
    'nutritionalInfo.protein',
    { width: 80, group: 'nutritional', decimalPlaces: 1, description: getLocalizedText('table.columns.proteinDescription') }
  ),
  createNumberColumn(
    'carbs',
    getLocalizedText('table.columns.carbs'),
    'nutritionalInfo.carbohydrates',
    { width: 80, group: 'nutritional', decimalPlaces: 1, description: getLocalizedText('table.columns.carbsDescription') }
  ),
  createNumberColumn(
    'fat',
    getLocalizedText('table.columns.fat'),
    'nutritionalInfo.fat',
    { width: 80, group: 'nutritional', decimalPlaces: 1, description: getLocalizedText('table.columns.fatDescription') }
  ),
  
  // Supplier Information
  createTextColumn(
    'supplier',
    getLocalizedText('table.columns.supplier'),
    'supplierInfo.name',
    { width: 150, group: 'supplier', description: getLocalizedText('table.columns.supplierDescription') }
  ),
  createEmailColumn(
    'supplierContact',
    getLocalizedText('table.columns.supplierContact'),
    'supplierInfo.contactEmail',
    { width: 180, group: 'supplier', description: getLocalizedText('table.columns.supplierContactDescription') }
  ),
  
  // Quality Information
  createNumberColumn(
    'qualityScore',
    getLocalizedText('table.columns.qualityScore'),
    'qualityMetrics.overallScore',
    { width: 100, group: 'quality', decimalPlaces: 1, description: getLocalizedText('table.columns.qualityScoreDescription') }
  ),
  createPercentageColumn(
    'purity',
    getLocalizedText('table.columns.purity'),
    'qualityMetrics.purity',
    { width: 80, group: 'quality', description: getLocalizedText('table.columns.purityDescription') }
  ),
  
  // Technical Information
  createNumberColumn(
    'shelfLife',
    getLocalizedText('table.columns.shelfLife'),
    'technicalInfo.shelfLifeDays',
    { width: 100, group: 'technical', description: getLocalizedText('table.columns.shelfLifeDescription') }
  ),
  createNumberColumn(
    'storageTemp',
    getLocalizedText('table.columns.storageTemp'),
    'technicalInfo.storageTemperature',
    { width: 100, group: 'technical', description: getLocalizedText('table.columns.storageTempDescription') }
  ),
  createDateColumn(
    'lastUpdated',
    getLocalizedText('table.columns.lastUpdated'),
    'lastUpdated',
    { width: 120, group: 'technical', description: getLocalizedText('table.columns.lastUpdatedDescription') }
  ),
];

// Column factory function
export const createColumn = (
  type: TableColumnType,
  id: string,
  header: string,
  accessorKey: keyof Ingredient,
  options: Partial<TableColumn> = {}
): ColumnDef<Ingredient> => {
  switch (type) {
    case TableColumnType.TEXT:
      return createTextColumn(id, header, accessorKey, options);
    case TableColumnType.NUMBER:
      return createNumberColumn(id, header, accessorKey, options);
    case TableColumnType.CURRENCY:
      return createCurrencyColumn(id, header, accessorKey, options);
    case TableColumnType.PERCENTAGE:
      return createPercentageColumn(id, header, accessorKey, options);
    case TableColumnType.DATE:
      return createDateColumn(id, header, accessorKey, options);
    case TableColumnType.EMAIL:
      return createEmailColumn(id, header, accessorKey, options);
    case TableColumnType.BOOLEAN:
      return createBooleanColumn(id, header, accessorKey, options);
    case TableColumnType.BADGE:
      return createBadgeColumn(id, header, accessorKey, options);
    default:
      return createTextColumn(id, header, accessorKey, options);
  }
};

// Column validation
export const validateColumn = (column: ColumnDef<Ingredient>): boolean => {
  return !!(column.id && column.header && column.accessorKey);
};

export const validateColumns = (columns: ColumnDef<Ingredient>[]): boolean => {
  return columns.every(validateColumn);
};

// Column sorting utilities
export const sortColumnsByGroup = (columns: ColumnDef<Ingredient>[], groups: TableColumnGroup[]): ColumnDef<Ingredient>[] => {
  const groupOrder = groups.reduce((acc, group, index) => {
    acc[group.id] = index;
    return acc;
  }, {} as Record<string, number>);

  return [...columns].sort((a, b) => {
    const aGroup = a.meta?.group || 'other';
    const bGroup = b.meta?.group || 'other';
    const aOrder = groupOrder[aGroup] ?? 999;
    const bOrder = groupOrder[bGroup] ?? 999;
    
    if (aOrder !== bOrder) {
      return aOrder - bOrder;
    }
    
    return (a.header as string).localeCompare(b.header as string);
  });
};


