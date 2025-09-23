/**
 * Localization Controller/Hook
 * 
 * This controller manages language state, provides translation functions,
 * handles language switching, and integrates with user preferences.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  SupportedLanguage, 
  TranslationKey, 
  TranslationParams, 
  LocalizationConfig,
  LocalizationState,
  LocalizationHook
} from '../localization/types';
import { LocalizationUtils } from '../localization/utils';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_CONSTANTS } from '../constants';

export interface UseLocalizationOptions {
  defaultLanguage?: SupportedLanguage;
  fallbackLanguage?: SupportedLanguage;
  enablePluralization?: boolean;
  enableRTL?: boolean;
  dateFormat?: string;
  timeFormat?: string;
  numberFormat?: {
    decimalSeparator: string;
    thousandsSeparator: string;
    currency: string;
  };
  persistLanguage?: boolean;
  storageKey?: string;
  onLanguageChange?: (language: SupportedLanguage) => void;
  onError?: (error: string) => void;
}

export const useLocalization = (options: UseLocalizationOptions = {}): LocalizationHook => {
  const {
    defaultLanguage = 'en',
    fallbackLanguage = 'en',
    enablePluralization = true,
    enableRTL = false,
    dateFormat = 'MM/DD/YYYY',
    timeFormat = '12h',
    numberFormat = {
      decimalSeparator: '.',
      thousandsSeparator: ',',
      currency: 'USD'
    },
    persistLanguage = true,
    storageKey = STORAGE_CONSTANTS.KEYS.USER_PREFERENCES,
    onLanguageChange,
    onError
  } = options;

  // Local storage hook for persisting language preference
  const { getItem, setItem, removeItem } = useLocalStorage();

  // Initialize localization utils
  const localizationUtils = useMemo(() => {
    return new LocalizationUtils({
      defaultLanguage,
      fallbackLanguage,
      enablePluralization,
      enableRTL,
      dateFormat,
      timeFormat,
      numberFormat
    });
  }, [defaultLanguage, fallbackLanguage, enablePluralization, enableRTL, dateFormat, timeFormat, numberFormat]);

  // State management
  const [state, setState] = useState<LocalizationState>(() => {
    const savedLanguage = persistLanguage ? getItem(storageKey)?.language : null;
    const initialLanguage = savedLanguage || defaultLanguage;
    
    return {
      currentLanguage: initialLanguage,
      availableLanguages: ['en', 'es', 'fr'],
      isRTL: enableRTL && localizationUtils.isRTL(),
      isLoading: false,
      error: null
    };
  });

  // Update localization utils when language changes
  useEffect(() => {
    localizationUtils.setLanguage(state.currentLanguage);
  }, [state.currentLanguage, localizationUtils]);

  // Load translations for the current language
  useEffect(() => {
    const loadTranslations = async () => {
      if (state.isLoading) return;

      setState(prev => ({ ...prev, isLoading: true, error: null }));

      try {
        const translations = await import(`../localization/${state.currentLanguage}`);
        localizationUtils.setTranslations(state.currentLanguage, translations[state.currentLanguage]);
        
        setState(prev => ({ 
          ...prev, 
          isLoading: false,
          isRTL: enableRTL && localizationUtils.isRTL()
        }));
      } catch (error) {
        const errorMessage = `Failed to load translations for ${state.currentLanguage}`;
        console.error(errorMessage, error);
        
        setState(prev => ({ 
          ...prev, 
          isLoading: false, 
          error: errorMessage 
        }));
        
        onError?.(errorMessage);
      }
    };

    loadTranslations();
  }, [state.currentLanguage, enableRTL, localizationUtils, onError]);

  // Set language function
  const setLanguage = useCallback((language: SupportedLanguage) => {
    if (language === state.currentLanguage) return;

    setState(prev => ({ ...prev, currentLanguage: language }));

    // Persist language preference
    if (persistLanguage) {
      try {
        const currentPrefs = getItem(storageKey) || {};
        setItem(storageKey, { ...currentPrefs, language });
      } catch (error) {
        console.warn('Failed to persist language preference:', error);
      }
    }

    // Call language change callback
    onLanguageChange?.(language);
  }, [state.currentLanguage, persistLanguage, storageKey, getItem, setItem, onLanguageChange]);

  // Translation function
  const translate = useCallback((key: TranslationKey, params?: TranslationParams): string => {
    try {
      return localizationUtils.translate(key, params);
    } catch (error) {
      console.warn(`Translation error for key "${key}":`, error);
      return key;
    }
  }, [localizationUtils]);

  // Plural translation function
  const translatePlural = useCallback((key: TranslationKey, count: number, params?: TranslationParams): string => {
    try {
      return localizationUtils.translatePlural(key, count, params);
    } catch (error) {
      console.warn(`Plural translation error for key "${key}":`, error);
      return key;
    }
  }, [localizationUtils]);

  // Date formatting function
  const formatDate = useCallback((date: Date, format?: string): string => {
    try {
      return localizationUtils.formatDate(date, format);
    } catch (error) {
      console.warn('Date formatting error:', error);
      return date.toLocaleDateString();
    }
  }, [localizationUtils]);

  // Time formatting function
  const formatTime = useCallback((date: Date, format?: string): string => {
    try {
      return localizationUtils.formatTime(date, format);
    } catch (error) {
      console.warn('Time formatting error:', error);
      return date.toLocaleTimeString();
    }
  }, [localizationUtils]);

  // Number formatting function
  const formatNumber = useCallback((number: number, options?: Intl.NumberFormatOptions): string => {
    try {
      return localizationUtils.formatNumber(number, options);
    } catch (error) {
      console.warn('Number formatting error:', error);
      return number.toString();
    }
  }, [localizationUtils]);

  // Currency formatting function
  const formatCurrency = useCallback((amount: number, currency?: string): string => {
    try {
      return localizationUtils.formatCurrency(amount, currency);
    } catch (error) {
      console.warn('Currency formatting error:', error);
      return `${currency || 'USD'} ${amount.toFixed(2)}`;
    }
  }, [localizationUtils]);

  // Percentage formatting function
  const formatPercentage = useCallback((value: number, decimals: number = 0): string => {
    try {
      return localizationUtils.formatPercentage(value, decimals);
    } catch (error) {
      console.warn('Percentage formatting error:', error);
      return `${value.toFixed(decimals)}%`;
    }
  }, [localizationUtils]);

  // RTL check function
  const isRTL = useCallback((): boolean => {
    return localizationUtils.isRTL();
  }, [localizationUtils]);

  // Text direction function
  const getTextDirection = useCallback((): 'ltr' | 'rtl' => {
    return localizationUtils.getTextDirection();
  }, [localizationUtils]);

  // Browser language detection
  const detectBrowserLanguage = useCallback((): SupportedLanguage => {
    return localizationUtils.detectBrowserLanguage();
  }, [localizationUtils]);

  // Supported languages
  const getSupportedLanguages = useCallback((): SupportedLanguage[] => {
    return localizationUtils.getSupportedLanguages();
  }, [localizationUtils]);

  // Language support check
  const isSupportedLanguage = useCallback((language: string): language is SupportedLanguage => {
    return localizationUtils.isSupportedLanguage(language);
  }, [localizationUtils]);

  // Language name function
  const getLanguageName = useCallback((language: SupportedLanguage): string => {
    return localizationUtils.getLanguageName(language);
  }, [localizationUtils]);

  // Locale function
  const getLocale = useCallback((): string => {
    return localizationUtils.getLocale();
  }, [localizationUtils]);

  // Actions object
  const actions = useMemo(() => ({
    setLanguage,
    translate,
    translatePlural,
    formatDate,
    formatTime,
    formatNumber,
    formatCurrency,
    formatPercentage,
    isRTL,
    getTextDirection,
    detectBrowserLanguage,
    getSupportedLanguages,
    isSupportedLanguage,
    getLanguageName,
    getLocale
  }), [
    setLanguage,
    translate,
    translatePlural,
    formatDate,
    formatTime,
    formatNumber,
    formatCurrency,
    formatPercentage,
    isRTL,
    getTextDirection,
    detectBrowserLanguage,
    getSupportedLanguages,
    isSupportedLanguage,
    getLanguageName,
    getLocale
  ]);

  return {
    state,
    actions
  };
};

// Export hook factory
export const createLocalizationHook = (options?: UseLocalizationOptions) => {
  return () => useLocalization(options);
};

// Export default hook
export default useLocalization;


