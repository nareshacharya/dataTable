/**
 * Configuration Index
 * 
 * This file serves as the main configuration export point, providing
 * centralized access to all application configuration modules.
 */

import { getFeaturesConfig } from './features';
import { defaultThemeConfig } from './theme';
import type { FeaturesConfig, ThemeConfig } from './features';
import type { ThemeConfig as ThemeConfigType } from './theme';

// Feature configuration exports
export {
  type FeatureConfig,
  type TableFeatures,
  type IngredientFeatures,
  type UserFeatures,
  type SystemFeatures,
  type FeaturesConfig,
  defaultFeaturesConfig,
  developmentFeaturesConfig,
  productionFeaturesConfig,
  getFeaturesConfig,
  isFeatureEnabled,
  getFeatureOptions,
} from './features';

// Theme configuration exports
export {
  type ColorPalette,
  type ColorScheme,
  type TypographyScale,
  type TypographyConfig,
  type SpacingConfig,
  type ComponentStyles,
  type ButtonStyles,
  type InputStyles,
  type TableStyles,
  type Theme,
  type ThemeVariant,
  type ThemeConfig,
  defaultColorScheme,
  defaultTypography,
  defaultSpacing,
  defaultButtonStyles,
  defaultInputStyles,
  defaultTableStyles,
  defaultBreakpoints,
  defaultTheme,
  darkColorScheme,
  darkTheme,
  defaultThemeConfig,
  getTheme,
  getColorValue,
  getTypographyStyle,
  getSpacingValue,
  generateCSSVariables,
} from './theme';

// Configuration factory function
export const createAppConfig = (environment: 'development' | 'production' | 'default' = 'default') => {
  return {
    features: getFeaturesConfig(environment),
    theme: defaultThemeConfig,
    environment,
  };
};

// Default application configuration
export const appConfig = createAppConfig();

// Configuration types
export interface AppConfig {
  features: FeaturesConfig;
  theme: ThemeConfigType;
  environment: 'development' | 'production' | 'default';
}
