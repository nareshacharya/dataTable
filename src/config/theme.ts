/**
 * Theme Configuration System
 * 
 * This file defines comprehensive design tokens, color schemes, typography,
 * spacing, and component-specific styling. It integrates with the existing
 * Tailwind CSS configuration and supports theming and customization.
 */

// Color palette interfaces
export interface ColorPalette {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}

export interface ColorScheme {
  primary: ColorPalette;
  secondary: ColorPalette;
  success: ColorPalette;
  warning: ColorPalette;
  error: ColorPalette;
  neutral: ColorPalette;
}

// Typography interfaces
export interface TypographyScale {
  fontFamily: string;
  fontSize: string;
  fontWeight: string | number;
  lineHeight: string | number;
  letterSpacing?: string;
}

export interface TypographyConfig {
  heading1: TypographyScale;
  heading2: TypographyScale;
  heading3: TypographyScale;
  heading4: TypographyScale;
  heading5: TypographyScale;
  heading6: TypographyScale;
  body: TypographyScale;
  bodySmall: TypographyScale;
  caption: TypographyScale;
  label: TypographyScale;
  button: TypographyScale;
  code: TypographyScale;
}

// Spacing interfaces
export interface SpacingConfig {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
  '3xl': string;
  '4xl': string;
}

// Component styling interfaces
export interface ComponentStyles {
  borderRadius: string;
  borderWidth: string;
  shadow: string;
  transition: string;
}

export interface ButtonStyles extends ComponentStyles {
  padding: {
    sm: string;
    md: string;
    lg: string;
  };
  fontSize: {
    sm: string;
    md: string;
    lg: string;
  };
}

export interface InputStyles extends ComponentStyles {
  padding: {
    sm: string;
    md: string;
    lg: string;
  };
  fontSize: {
    sm: string;
    md: string;
    lg: string;
  };
}

export interface TableStyles extends ComponentStyles {
  headerHeight: string;
  rowHeight: string;
  cellPadding: string;
  borderColor: string;
}

// Theme interface
export interface Theme {
  colors: ColorScheme;
  typography: TypographyConfig;
  spacing: SpacingConfig;
  components: {
    button: ButtonStyles;
    input: InputStyles;
    table: TableStyles;
  };
  breakpoints: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
  };
}

// Default color scheme (matches tailwind.config.js)
export const defaultColorScheme: ColorScheme = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
};

// Typography configuration
export const defaultTypography: TypographyConfig = {
  heading1: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '2.25rem',
    fontWeight: '700',
    lineHeight: '2.5rem',
    letterSpacing: '-0.025em',
  },
  heading2: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '1.875rem',
    fontWeight: '600',
    lineHeight: '2.25rem',
    letterSpacing: '-0.025em',
  },
  heading3: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '1.5rem',
    fontWeight: '600',
    lineHeight: '2rem',
    letterSpacing: '-0.025em',
  },
  heading4: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '1.25rem',
    fontWeight: '600',
    lineHeight: '1.75rem',
  },
  heading5: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '1.125rem',
    fontWeight: '600',
    lineHeight: '1.75rem',
  },
  heading6: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '1rem',
    fontWeight: '600',
    lineHeight: '1.5rem',
  },
  body: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '1rem',
    fontWeight: '400',
    lineHeight: '1.5rem',
  },
  bodySmall: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '0.875rem',
    fontWeight: '400',
    lineHeight: '1.25rem',
  },
  caption: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '0.75rem',
    fontWeight: '400',
    lineHeight: '1rem',
  },
  label: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '0.875rem',
    fontWeight: '500',
    lineHeight: '1.25rem',
  },
  button: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: '0.875rem',
    fontWeight: '500',
    lineHeight: '1.25rem',
  },
  code: {
    fontFamily: 'JetBrains Mono, monospace',
    fontSize: '0.875rem',
    fontWeight: '400',
    lineHeight: '1.25rem',
  },
};

// Spacing configuration
export const defaultSpacing: SpacingConfig = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
  '4xl': '6rem',
};

// Component styles
export const defaultButtonStyles: ButtonStyles = {
  borderRadius: '0.375rem',
  borderWidth: '1px',
  shadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  transition: 'all 0.15s ease-in-out',
  padding: {
    sm: '0.5rem 0.75rem',
    md: '0.625rem 1rem',
    lg: '0.75rem 1.5rem',
  },
  fontSize: {
    sm: '0.75rem',
    md: '0.875rem',
    lg: '1rem',
  },
};

export const defaultInputStyles: InputStyles = {
  borderRadius: '0.375rem',
  borderWidth: '1px',
  shadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  transition: 'all 0.15s ease-in-out',
  padding: {
    sm: '0.5rem 0.75rem',
    md: '0.625rem 1rem',
    lg: '0.75rem 1rem',
  },
  fontSize: {
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
  },
};

export const defaultTableStyles: TableStyles = {
  borderRadius: '0.5rem',
  borderWidth: '1px',
  shadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  transition: 'all 0.15s ease-in-out',
  headerHeight: '3rem',
  rowHeight: '2.5rem',
  cellPadding: '0.75rem 1rem',
  borderColor: '#e5e7eb',
};

// Breakpoints (matches tailwind.config.js)
export const defaultBreakpoints = {
  xs: '475px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Default theme
export const defaultTheme: Theme = {
  colors: defaultColorScheme,
  typography: defaultTypography,
  spacing: defaultSpacing,
  components: {
    button: defaultButtonStyles,
    input: defaultInputStyles,
    table: defaultTableStyles,
  },
  breakpoints: defaultBreakpoints,
};

// Dark theme color scheme
export const darkColorScheme: ColorScheme = {
  primary: {
    50: '#1e3a8a',
    100: '#1e40af',
    200: '#1d4ed8',
    300: '#2563eb',
    400: '#3b82f6',
    500: '#60a5fa',
    600: '#93c5fd',
    700: '#bfdbfe',
    800: '#dbeafe',
    900: '#eff6ff',
  },
  secondary: {
    50: '#0f172a',
    100: '#1e293b',
    200: '#334155',
    300: '#475569',
    400: '#64748b',
    500: '#94a3b8',
    600: '#cbd5e1',
    700: '#e2e8f0',
    800: '#f1f5f9',
    900: '#f8fafc',
  },
  success: {
    50: '#14532d',
    100: '#166534',
    200: '#15803d',
    300: '#16a34a',
    400: '#22c55e',
    500: '#4ade80',
    600: '#86efac',
    700: '#bbf7d0',
    800: '#dcfce7',
    900: '#f0fdf4',
  },
  warning: {
    50: '#78350f',
    100: '#92400e',
    200: '#b45309',
    300: '#d97706',
    400: '#f59e0b',
    500: '#fbbf24',
    600: '#fcd34d',
    700: '#fde68a',
    800: '#fef3c7',
    900: '#fffbeb',
  },
  error: {
    50: '#7f1d1d',
    100: '#991b1b',
    200: '#b91c1c',
    300: '#dc2626',
    400: '#ef4444',
    500: '#f87171',
    600: '#fca5a5',
    700: '#fecaca',
    800: '#fee2e2',
    900: '#fef2f2',
  },
  neutral: {
    50: '#171717',
    100: '#262626',
    200: '#404040',
    300: '#525252',
    400: '#737373',
    500: '#a3a3a3',
    600: '#d4d4d4',
    700: '#e5e5e5',
    800: '#f5f5f5',
    900: '#fafafa',
  },
};

// Dark theme
export const darkTheme: Theme = {
  colors: darkColorScheme,
  typography: defaultTypography,
  spacing: defaultSpacing,
  components: {
    button: defaultButtonStyles,
    input: defaultInputStyles,
    table: defaultTableStyles,
  },
  breakpoints: defaultBreakpoints,
};

// Theme variants
export type ThemeVariant = 'light' | 'dark';

// Theme configuration
export interface ThemeConfig {
  current: ThemeVariant;
  themes: {
    light: Theme;
    dark: Theme;
  };
}

// Default theme configuration
export const defaultThemeConfig: ThemeConfig = {
  current: 'light',
  themes: {
    light: defaultTheme,
    dark: darkTheme,
  },
};

// Theme utility functions
export const getTheme = (variant: ThemeVariant): Theme => {
  return variant === 'dark' ? darkTheme : defaultTheme;
};

export const getColorValue = (theme: Theme, colorPath: string): string => {
  const keys = colorPath.split('.');
  let current: any = theme.colors;
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return '#000000'; // fallback color
    }
  }
  
  return typeof current === 'string' ? current : '#000000';
};

export const getTypographyStyle = (theme: Theme, typographyKey: keyof TypographyConfig): TypographyScale => {
  return theme.typography[typographyKey];
};

export const getSpacingValue = (theme: Theme, spacingKey: keyof SpacingConfig): string => {
  return theme.spacing[spacingKey];
};

// CSS custom properties generator
export const generateCSSVariables = (theme: Theme): Record<string, string> => {
  const variables: Record<string, string> = {};
  
  // Color variables
  Object.entries(theme.colors).forEach(([colorName, colorPalette]) => {
    Object.entries(colorPalette).forEach(([shade, value]) => {
      variables[`--color-${colorName}-${shade}`] = value;
    });
  });
  
  // Typography variables
  Object.entries(theme.typography).forEach(([typographyKey, typographyValue]) => {
    variables[`--font-${typographyKey}-family`] = typographyValue.fontFamily;
    variables[`--font-${typographyKey}-size`] = typographyValue.fontSize;
    variables[`--font-${typographyKey}-weight`] = typographyValue.fontWeight.toString();
    variables[`--font-${typographyKey}-line-height`] = typographyValue.lineHeight.toString();
    if (typographyValue.letterSpacing) {
      variables[`--font-${typographyKey}-letter-spacing`] = typographyValue.letterSpacing;
    }
  });
  
  // Spacing variables
  Object.entries(theme.spacing).forEach(([spacingKey, value]) => {
    variables[`--spacing-${spacingKey}`] = value;
  });
  
  return variables;
};
