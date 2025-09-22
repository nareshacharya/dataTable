/**
 * Localization Index
 * 
 * This file exports all translation modules, utilities, and provides
 * the main localization configuration.
 */

export { en } from './en';
export { es } from './es';
export { fr } from './fr';
export { LocalizationUtils, createLocalizationUtils, localizationUtils } from './utils';
export * from './types';

// Main localization configuration
export const localizationConfig = {
  defaultLanguage: 'en' as const,
  fallbackLanguage: 'en' as const,
  enablePluralization: true,
  enableRTL: false,
  dateFormat: 'MM/DD/YYYY',
  timeFormat: '12h',
  numberFormat: {
    decimalSeparator: '.',
    thousandsSeparator: ',',
    currency: 'USD'
  }
};

// Available languages
export const availableLanguages = [
  { code: 'en', name: 'English', nativeName: 'English', locale: 'en-US' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', locale: 'es-ES' },
  { code: 'fr', name: 'French', nativeName: 'Français', locale: 'fr-FR' }
];

// Language detection utilities
export const detectBrowserLanguage = (): string => {
  const browserLanguage = navigator.language.split('-')[0];
  const supportedLanguages = availableLanguages.map(lang => lang.code);
  
  if (supportedLanguages.includes(browserLanguage as any)) {
    return browserLanguage;
  }
  
  return localizationConfig.defaultLanguage;
};

// Translation loading utilities
export const loadTranslations = async (language: string) => {
  switch (language) {
    case 'en':
      return (await import('./en')).en;
    case 'es':
      return (await import('./es')).es;
    case 'fr':
      return (await import('./fr')).fr;
    default:
      return (await import('./en')).en;
  }
};

// Export all translations
export const translations = {
  en: () => import('./en').then(m => m.en),
  es: () => import('./es').then(m => m.es),
  fr: () => import('./fr').then(m => m.fr)
};

// Simple localization function for table columns
export const getLocalizedText = (key: string): string => {
  // For now, return a simple mapping for table columns
  const tableColumnTexts: Record<string, string> = {
    'table.columns.basic': 'Basic',
    'table.columns.basicDescription': 'Basic ingredient information',
    'table.columns.nutritional': 'Nutritional',
    'table.columns.nutritionalDescription': 'Nutritional information',
    'table.columns.supplier': 'Supplier',
    'table.columns.supplierDescription': 'Supplier information',
    'table.columns.quality': 'Quality',
    'table.columns.qualityDescription': 'Quality metrics',
    'table.columns.technical': 'Technical',
    'table.columns.technicalDescription': 'Technical specifications',
    'table.columns.id': 'ID',
    'table.columns.idDescription': 'Unique ingredient identifier',
    'table.columns.name': 'Name',
    'table.columns.nameDescription': 'Ingredient name',
    'table.columns.category': 'Category',
    'table.columns.categoryDescription': 'Ingredient category',
    'table.columns.price': 'Price',
    'table.columns.priceDescription': 'Unit price',
    'table.columns.unit': 'Unit',
    'table.columns.unitDescription': 'Measurement unit',
    'table.columns.calories': 'Calories',
    'table.columns.caloriesDescription': 'Calories per unit',
    'table.columns.protein': 'Protein',
    'table.columns.proteinDescription': 'Protein content',
    'table.columns.carbs': 'Carbs',
    'table.columns.carbsDescription': 'Carbohydrate content',
    'table.columns.fat': 'Fat',
    'table.columns.fatDescription': 'Fat content',
    'table.columns.supplierContact': 'Contact',
    'table.columns.supplierContactDescription': 'Supplier contact email',
    'table.columns.qualityScore': 'Quality Score',
    'table.columns.qualityScoreDescription': 'Overall quality score',
    'table.columns.purity': 'Purity',
    'table.columns.purityDescription': 'Ingredient purity percentage',
    'table.columns.shelfLife': 'Shelf Life',
    'table.columns.shelfLifeDescription': 'Shelf life in days',
    'table.columns.storageTemp': 'Storage Temp',
    'table.columns.storageTempDescription': 'Storage temperature',
    'table.columns.lastUpdated': 'Last Updated',
    'table.columns.lastUpdatedDescription': 'Last update date',
  };
  
  return tableColumnTexts[key] || key;
};
