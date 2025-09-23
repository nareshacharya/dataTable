/**
 * Localization Types
 * 
 * This file contains localization types and interfaces for translation keys,
 * language configurations, and localization settings.
 */

export type SupportedLanguage = 'en' | 'es' | 'fr';

export type TranslationKey = string;

export type TranslationParams = Record<string, any>;

export interface LocalizationConfig {
  defaultLanguage: SupportedLanguage;
  fallbackLanguage: SupportedLanguage;
  enablePluralization: boolean;
  enableRTL: boolean;
  dateFormat: string;
  timeFormat: string;
  numberFormat: {
    decimalSeparator: string;
    thousandsSeparator: string;
    currency: string;
  };
}

export interface PluralRule {
  language: SupportedLanguage;
  rules: Array<{
    condition: (n: number) => boolean;
    form: string;
  }>;
}

export interface TranslationNamespace {
  [key: string]: string | TranslationNamespace;
}

export interface LanguageInfo {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  direction: 'ltr' | 'rtl';
  locale: string;
  dateFormat: string;
  timeFormat: string;
  numberFormat: {
    decimalSeparator: string;
    thousandsSeparator: string;
    currency: string;
  };
}

export interface LocalizationState {
  currentLanguage: SupportedLanguage;
  availableLanguages: SupportedLanguage[];
  isRTL: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LocalizationContextType {
  state: LocalizationState;
  actions: {
    setLanguage: (language: SupportedLanguage) => void;
    translate: (key: TranslationKey, params?: TranslationParams) => string;
    translatePlural: (key: TranslationKey, count: number, params?: TranslationParams) => string;
    formatDate: (date: Date, format?: string) => string;
    formatTime: (date: Date, format?: string) => string;
    formatNumber: (number: number, options?: Intl.NumberFormatOptions) => string;
    formatCurrency: (amount: number, currency?: string) => string;
    formatPercentage: (value: number, decimals?: number) => string;
    isRTL: () => boolean;
    getTextDirection: () => 'ltr' | 'rtl';
    detectBrowserLanguage: () => SupportedLanguage;
    getSupportedLanguages: () => SupportedLanguage[];
    isSupportedLanguage: (language: string) => language is SupportedLanguage;
    getLanguageName: (language: SupportedLanguage) => string;
    getLocale: () => string;
  };
}

export interface LocalizationProviderProps {
  children: React.ReactNode;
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
  translations?: Record<SupportedLanguage, TranslationNamespace>;
  onLanguageChange?: (language: SupportedLanguage) => void;
  onError?: (error: string) => void;
}

export interface LocalizationHook {
  state: LocalizationState;
  actions: LocalizationContextType['actions'];
}

export interface LocalizationService {
  getCurrentLanguage(): SupportedLanguage;
  setLanguage(language: SupportedLanguage): void;
  translate(key: TranslationKey, params?: TranslationParams): string;
  translatePlural(key: TranslationKey, count: number, params?: TranslationParams): string;
  formatDate(date: Date, format?: string): string;
  formatTime(date: Date, format?: string): string;
  formatNumber(number: number, options?: Intl.NumberFormatOptions): string;
  formatCurrency(amount: number, currency?: string): string;
  formatPercentage(value: number, decimals?: number): string;
  isRTL(): boolean;
  getTextDirection(): 'ltr' | 'rtl';
  detectBrowserLanguage(): SupportedLanguage;
  getSupportedLanguages(): SupportedLanguage[];
  isSupportedLanguage(language: string): language is SupportedLanguage;
  getLanguageName(language: SupportedLanguage): string;
  getLocale(): string;
  updateConfig(config: Partial<LocalizationConfig>): void;
  getConfig(): LocalizationConfig;
}

export interface LocalizationStorage {
  getLanguage(): SupportedLanguage | null;
  setLanguage(language: SupportedLanguage): void;
  removeLanguage(): void;
  getConfig(): Partial<LocalizationConfig> | null;
  setConfig(config: Partial<LocalizationConfig>): void;
  removeConfig(): void;
}

export interface LocalizationEvent {
  type: 'language_changed' | 'config_updated' | 'error_occurred';
  payload: {
    language?: SupportedLanguage;
    config?: Partial<LocalizationConfig>;
    error?: string;
  };
}

export interface LocalizationEventListener {
  (event: LocalizationEvent): void;
}

export interface LocalizationEventEmitter {
  addEventListener(event: LocalizationEvent['type'], listener: LocalizationEventListener): void;
  removeEventListener(event: LocalizationEvent['type'], listener: LocalizationEventListener): void;
  emit(event: LocalizationEvent): void;
}

export interface LocalizationValidator {
  validateLanguage(language: string): boolean;
  validateTranslationKey(key: string): boolean;
  validateTranslationParams(params: any): boolean;
  validateConfig(config: any): boolean;
}

export interface LocalizationCache {
  get(key: string): any;
  set(key: string, value: any): void;
  delete(key: string): void;
  clear(): void;
  has(key: string): boolean;
  size(): number;
}

export interface LocalizationLoader {
  loadLanguage(language: SupportedLanguage): Promise<TranslationNamespace>;
  loadAllLanguages(): Promise<Record<SupportedLanguage, TranslationNamespace>>;
  preloadLanguage(language: SupportedLanguage): Promise<void>;
  preloadAllLanguages(): Promise<void>;
}

export interface LocalizationManager {
  config: LocalizationConfig;
  state: LocalizationState;
  service: LocalizationService;
  storage: LocalizationStorage;
  validator: LocalizationValidator;
  cache: LocalizationCache;
  loader: LocalizationLoader;
  eventEmitter: LocalizationEventEmitter;
  
  initialize(): Promise<void>;
  destroy(): void;
  updateConfig(config: Partial<LocalizationConfig>): void;
  setLanguage(language: SupportedLanguage): Promise<void>;
  getCurrentLanguage(): SupportedLanguage;
  translate(key: TranslationKey, params?: TranslationParams): string;
  translatePlural(key: TranslationKey, count: number, params?: TranslationParams): string;
  formatDate(date: Date, format?: string): string;
  formatTime(date: Date, format?: string): string;
  formatNumber(number: number, options?: Intl.NumberFormatOptions): string;
  formatCurrency(amount: number, currency?: string): string;
  formatPercentage(value: number, decimals?: number): string;
  isRTL(): boolean;
  getTextDirection(): 'ltr' | 'rtl';
  detectBrowserLanguage(): SupportedLanguage;
  getSupportedLanguages(): SupportedLanguage[];
  isSupportedLanguage(language: string): language is SupportedLanguage;
  getLanguageName(language: SupportedLanguage): string;
  getLocale(): string;
  addEventListener(event: LocalizationEvent['type'], listener: LocalizationEventListener): void;
  removeEventListener(event: LocalizationEvent['type'], listener: LocalizationEventListener): void;
  emit(event: LocalizationEvent): void;
}

// Export all types
export type {
  SupportedLanguage,
  TranslationKey,
  TranslationParams,
  LocalizationConfig,
  PluralRule,
  TranslationNamespace,
  LanguageInfo,
  LocalizationState,
  LocalizationContextType,
  LocalizationProviderProps,
  LocalizationHook,
  LocalizationService,
  LocalizationStorage,
  LocalizationEvent,
  LocalizationEventListener,
  LocalizationEventEmitter,
  LocalizationValidator,
  LocalizationCache,
  LocalizationLoader,
  LocalizationManager
};


