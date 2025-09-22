/**
 * Localization Utilities
 * 
 * This file contains localization utilities including translation functions,
 * language detection, pluralization rules, date/number formatting, and RTL support utilities.
 */

import { FORMATTING_CONSTANTS } from '../constants';
import type { SupportedLanguage, TranslationKey, TranslationParams, LocalizationConfig, PluralRule } from './types';

export class LocalizationUtils {
  private config: LocalizationConfig;
  private currentLanguage: SupportedLanguage;
  private translations: Record<SupportedLanguage, any> = {};
  private pluralRules: Record<SupportedLanguage, PluralRule> = {};

  constructor(config: LocalizationConfig) {
    this.config = {
      defaultLanguage: 'en',
      fallbackLanguage: 'en',
      enablePluralization: true,
      enableRTL: false,
      dateFormat: 'MM/DD/YYYY',
      timeFormat: '12h',
      numberFormat: {
        decimalSeparator: '.',
        thousandsSeparator: ',',
        currency: 'USD'
      },
      ...config
    };

    this.currentLanguage = this.config.defaultLanguage;
    this.setupPluralRules();
  }

  /**
   * Set the current language
   */
  setLanguage(language: SupportedLanguage): void {
    this.currentLanguage = language;
  }

  /**
   * Get the current language
   */
  getCurrentLanguage(): SupportedLanguage {
    return this.currentLanguage;
  }

  /**
   * Set translations for a language
   */
  setTranslations(language: SupportedLanguage, translations: any): void {
    this.translations[language] = translations;
  }

  /**
   * Get translation for a key
   */
  translate(key: TranslationKey, params?: TranslationParams): string {
    const translation = this.getTranslation(key);
    
    if (!translation) {
      console.warn(`Translation missing for key: ${key}`);
      return key;
    }

    return this.interpolate(translation, params);
  }

  /**
   * Get translation with pluralization
   */
  translatePlural(key: TranslationKey, count: number, params?: TranslationParams): string {
    if (!this.config.enablePluralization) {
      return this.translate(key, { ...params, count });
    }

    const pluralKey = this.getPluralKey(key, count);
    return this.translate(pluralKey, { ...params, count });
  }

  /**
   * Format a date according to the current locale
   */
  formatDate(date: Date, format?: string): string {
    const formatToUse = format || this.config.dateFormat;
    const locale = this.getLocale();
    
    try {
      return new Intl.DateTimeFormat(locale, this.getDateOptions(formatToUse)).format(date);
    } catch (error) {
      console.warn('Date formatting error:', error);
      return date.toLocaleDateString();
    }
  }

  /**
   * Format a time according to the current locale
   */
  formatTime(date: Date, format?: string): string {
    const formatToUse = format || this.config.timeFormat;
    const locale = this.getLocale();
    
    try {
      return new Intl.DateTimeFormat(locale, this.getTimeOptions(formatToUse)).format(date);
    } catch (error) {
      console.warn('Time formatting error:', error);
      return date.toLocaleTimeString();
    }
  }

  /**
   * Format a number according to the current locale
   */
  formatNumber(number: number, options?: Intl.NumberFormatOptions): string {
    const locale = this.getLocale();
    
    try {
      return new Intl.NumberFormat(locale, options).format(number);
    } catch (error) {
      console.warn('Number formatting error:', error);
      return number.toString();
    }
  }

  /**
   * Format currency according to the current locale
   */
  formatCurrency(amount: number, currency?: string): string {
    const currencyToUse = currency || this.config.numberFormat.currency;
    const locale = this.getLocale();
    
    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyToUse
      }).format(amount);
    } catch (error) {
      console.warn('Currency formatting error:', error);
      return `${currencyToUse} ${amount.toFixed(2)}`;
    }
  }

  /**
   * Format percentage according to the current locale
   */
  formatPercentage(value: number, decimals: number = 0): string {
    const locale = this.getLocale();
    
    try {
      return new Intl.NumberFormat(locale, {
        style: 'percent',
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }).format(value / 100);
    } catch (error) {
      console.warn('Percentage formatting error:', error);
      return `${value.toFixed(decimals)}%`;
    }
  }

  /**
   * Check if the current language is RTL
   */
  isRTL(): boolean {
    if (!this.config.enableRTL) return false;
    
    const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
    return rtlLanguages.includes(this.currentLanguage);
  }

  /**
   * Get text direction for the current language
   */
  getTextDirection(): 'ltr' | 'rtl' {
    return this.isRTL() ? 'rtl' : 'ltr';
  }

  /**
   * Detect language from browser settings
   */
  detectBrowserLanguage(): SupportedLanguage {
    const browserLanguage = navigator.language.split('-')[0] as SupportedLanguage;
    
    if (this.isSupportedLanguage(browserLanguage)) {
      return browserLanguage;
    }
    
    return this.config.defaultLanguage;
  }

  /**
   * Get all supported languages
   */
  getSupportedLanguages(): SupportedLanguage[] {
    return ['en', 'es', 'fr'];
  }

  /**
   * Check if a language is supported
   */
  isSupportedLanguage(language: string): language is SupportedLanguage {
    return this.getSupportedLanguages().includes(language as SupportedLanguage);
  }

  /**
   * Get language name in the current language
   */
  getLanguageName(language: SupportedLanguage): string {
    const languageNames: Record<SupportedLanguage, Record<SupportedLanguage, string>> = {
      en: {
        en: 'English',
        es: 'Spanish',
        fr: 'French'
      },
      es: {
        en: 'Inglés',
        es: 'Español',
        fr: 'Francés'
      },
      fr: {
        en: 'Anglais',
        es: 'Espagnol',
        fr: 'Français'
      }
    };

    return languageNames[this.currentLanguage][language] || language;
  }

  /**
   * Get locale string for the current language
   */
  getLocale(): string {
    const localeMap: Record<SupportedLanguage, string> = {
      en: 'en-US',
      es: 'es-ES',
      fr: 'fr-FR'
    };

    return localeMap[this.currentLanguage] || 'en-US';
  }

  /**
   * Update configuration
   */
  updateConfig(config: Partial<LocalizationConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get current configuration
   */
  getConfig(): LocalizationConfig {
    return { ...this.config };
  }

  // Private methods

  private getTranslation(key: TranslationKey): string {
    const keys = key.split('.');
    let translation = this.translations[this.currentLanguage];

    for (const k of keys) {
      if (translation && typeof translation === 'object' && k in translation) {
        translation = translation[k];
      } else {
        // Fallback to default language
        translation = this.translations[this.config.fallbackLanguage];
        for (const fallbackKey of keys) {
          if (translation && typeof translation === 'object' && fallbackKey in translation) {
            translation = translation[fallbackKey];
          } else {
            return '';
          }
        }
        break;
      }
    }

    return typeof translation === 'string' ? translation : '';
  }

  private interpolate(text: string, params?: TranslationParams): string {
    if (!params) return text;

    return text.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return params[key] !== undefined ? String(params[key]) : match;
    });
  }

  private getPluralKey(key: TranslationKey, count: number): TranslationKey {
    const rule = this.pluralRules[this.currentLanguage];
    if (!rule) return key;

    const form = rule.rules.find(r => r.condition(count))?.form || 'other';
    return `${key}.${form}`;
  }

  private setupPluralRules(): void {
    this.pluralRules = {
      en: {
        language: 'en',
        rules: [
          { condition: (n) => n === 1, form: 'one' },
          { condition: (n) => n !== 1, form: 'other' }
        ]
      },
      es: {
        language: 'es',
        rules: [
          { condition: (n) => n === 1, form: 'one' },
          { condition: (n) => n !== 1, form: 'other' }
        ]
      },
      fr: {
        language: 'fr',
        rules: [
          { condition: (n) => n <= 1, form: 'one' },
          { condition: (n) => n > 1, form: 'other' }
        ]
      }
    };
  }

  private getDateOptions(format: string): Intl.DateTimeFormatOptions {
    switch (format) {
      case 'MM/DD/YYYY':
        return { month: '2-digit', day: '2-digit', year: 'numeric' };
      case 'DD/MM/YYYY':
        return { day: '2-digit', month: '2-digit', year: 'numeric' };
      case 'YYYY-MM-DD':
        return { year: 'numeric', month: '2-digit', day: '2-digit' };
      case 'MMM DD, YYYY':
        return { month: 'short', day: 'numeric', year: 'numeric' };
      case 'MMMM DD, YYYY':
        return { month: 'long', day: 'numeric', year: 'numeric' };
      default:
        return { month: '2-digit', day: '2-digit', year: 'numeric' };
    }
  }

  private getTimeOptions(format: string): Intl.DateTimeFormatOptions {
    switch (format) {
      case '12h':
        return { hour: 'numeric', minute: '2-digit', hour12: true };
      case '24h':
        return { hour: '2-digit', minute: '2-digit', hour12: false };
      default:
        return { hour: 'numeric', minute: '2-digit', hour12: true };
    }
  }
}

// Export utility functions
export const createLocalizationUtils = (config?: Partial<LocalizationConfig>): LocalizationUtils => {
  return new LocalizationUtils({
    defaultLanguage: 'en',
    fallbackLanguage: 'en',
    enablePluralization: true,
    enableRTL: false,
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    numberFormat: {
      decimalSeparator: '.',
      thousandsSeparator: ',',
      currency: 'USD'
    },
    ...config
  });
};

// Export default instance
export const localizationUtils = createLocalizationUtils();
