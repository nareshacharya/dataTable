/**
 * Theme Controller
 * 
 * A theme controller/hook for managing theme state, switching between themes,
 * and providing theme context throughout the application.
 */

import React, { useState, useEffect, useContext, createContext, ReactNode } from 'react';
import { 
  Theme, 
  ThemeVariant, 
  ThemeConfig, 
  defaultTheme, 
  darkTheme, 
  defaultThemeConfig,
  getTheme,
  generateCSSVariables 
} from '../config/theme';

// Theme context interface
export interface ThemeContextType {
  theme: Theme;
  variant: ThemeVariant;
  config: ThemeConfig;
  setTheme: (variant: ThemeVariant) => void;
  toggleTheme: () => void;
  isDark: boolean;
  isLight: boolean;
  applyTheme: () => void;
  getColorValue: (colorPath: string) => string;
  getTypographyStyle: (typographyKey: keyof typeof defaultTheme.typography) => typeof defaultTheme.typography.body;
  getSpacingValue: (spacingKey: keyof typeof defaultTheme.spacing) => string;
}

// Theme context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Theme provider props
export interface ThemeProviderProps {
  children: ReactNode;
  defaultVariant?: ThemeVariant;
  storageKey?: string;
  enableSystemTheme?: boolean;
  enablePersistence?: boolean;
}

// Theme provider component
export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  defaultVariant = 'light',
  storageKey = 'theme-preference',
  enableSystemTheme = true,
  enablePersistence = true,
}) => {
  // State
  const [variant, setVariant] = useState<ThemeVariant>(defaultVariant);
  const [config, setConfig] = useState<ThemeConfig>(defaultThemeConfig);

  // Get system theme preference
  const getSystemTheme = (): ThemeVariant => {
    if (typeof window === 'undefined' || !enableSystemTheme) {
      return defaultVariant;
    }
    
    try {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return defaultVariant;
    }
  };

  // Load theme from storage
  const loadThemeFromStorage = (): ThemeVariant => {
    if (typeof window === 'undefined' || !enablePersistence) {
      return defaultVariant;
    }
    
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored && (stored === 'light' || stored === 'dark')) {
        return stored as ThemeVariant;
      }
    } catch (error) {
      console.warn('Failed to load theme from storage:', error);
    }
    
    return defaultVariant;
  };

  // Save theme to storage
  const saveThemeToStorage = (themeVariant: ThemeVariant) => {
    if (typeof window === 'undefined' || !enablePersistence) {
      return;
    }
    
    try {
      localStorage.setItem(storageKey, themeVariant);
    } catch (error) {
      console.warn('Failed to save theme to storage:', error);
    }
  };

  // Initialize theme
  useEffect(() => {
    const storedTheme = loadThemeFromStorage();
    const systemTheme = getSystemTheme();
    const initialTheme = storedTheme !== defaultVariant ? storedTheme : systemTheme;
    
    setVariant(initialTheme);
  }, [defaultVariant, storageKey, enablePersistence, enableSystemTheme]);

  // Update config when variant changes
  useEffect(() => {
    setConfig(prevConfig => ({
      ...prevConfig,
      current: variant,
    }));
  }, [variant]);

  // Apply theme to document
  const applyTheme = () => {
    if (typeof document === 'undefined') {
      return;
    }
    
    const theme = getTheme(variant);
    const cssVariables = generateCSSVariables(theme);
    
    // Apply CSS variables to document root
    const root = document.documentElement;
    Object.entries(cssVariables).forEach(([property, value]) => {
      root.style.setProperty(property, value);
    });
    
    // Update document class for theme-specific styling
    root.classList.remove('light', 'dark');
    root.classList.add(variant);
    
    // Update meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', variant === 'dark' ? '#1e293b' : '#ffffff');
    }
  };

  // Apply theme when variant changes
  useEffect(() => {
    applyTheme();
  }, [variant]);

  // Listen for system theme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !enableSystemTheme) {
      return;
    }
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const systemTheme = e.matches ? 'dark' : 'light';
      // Only update if no user preference is stored
      if (!enablePersistence || !localStorage.getItem(storageKey)) {
        setVariant(systemTheme);
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [enableSystemTheme, enablePersistence, storageKey]);

  // Theme functions
  const setTheme = (newVariant: ThemeVariant) => {
    setVariant(newVariant);
    saveThemeToStorage(newVariant);
  };

  const toggleTheme = () => {
    const newVariant = variant === 'light' ? 'dark' : 'light';
    setTheme(newVariant);
  };

  // Utility functions
  const getColorValue = (colorPath: string): string => {
    const theme = getTheme(variant);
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

  const getTypographyStyle = (typographyKey: keyof typeof defaultTheme.typography) => {
    const theme = getTheme(variant);
    return theme.typography[typographyKey];
  };

  const getSpacingValue = (spacingKey: keyof typeof defaultTheme.spacing) => {
    const theme = getTheme(variant);
    return theme.spacing[spacingKey];
  };

  // Context value
  const contextValue: ThemeContextType = {
    theme: getTheme(variant),
    variant,
    config,
    setTheme,
    toggleTheme,
    isDark: variant === 'dark',
    isLight: variant === 'light',
    applyTheme,
    getColorValue,
    getTypographyStyle,
    getSpacingValue,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Theme hook
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
};

// Theme toggle hook
export const useThemeToggle = () => {
  const { toggleTheme, variant, isDark, isLight } = useTheme();
  
  return {
    toggleTheme,
    variant,
    isDark,
    isLight,
  };
};

// Theme color hook
export const useThemeColor = (colorPath: string) => {
  const { getColorValue } = useTheme();
  
  return getColorValue(colorPath);
};

// Theme typography hook
export const useThemeTypography = (typographyKey: keyof typeof defaultTheme.typography) => {
  const { getTypographyStyle } = useTheme();
  
  return getTypographyStyle(typographyKey);
};

// Theme spacing hook
export const useThemeSpacing = (spacingKey: keyof typeof defaultTheme.spacing) => {
  const { getSpacingValue } = useTheme();
  
  return getSpacingValue(spacingKey);
};

// Theme persistence hook
export const useThemePersistence = (storageKey: string = 'theme-preference') => {
  const { variant, setTheme } = useTheme();
  
  const saveTheme = (themeVariant: ThemeVariant) => {
    setTheme(themeVariant);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(storageKey, themeVariant);
      } catch (error) {
        console.warn('Failed to save theme to storage:', error);
      }
    }
  };
  
  const loadTheme = (): ThemeVariant | null => {
    if (typeof window === 'undefined') {
      return null;
    }
    
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored && (stored === 'light' || stored === 'dark')) {
        return stored as ThemeVariant;
      }
    } catch (error) {
      console.warn('Failed to load theme from storage:', error);
    }
    
    return null;
  };
  
  const clearTheme = () => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(storageKey);
      } catch (error) {
        console.warn('Failed to clear theme from storage:', error);
      }
    }
  };
  
  return {
    currentTheme: variant,
    saveTheme,
    loadTheme,
    clearTheme,
  };
};

// Theme system detection hook
export const useSystemTheme = () => {
  const [systemTheme, setSystemTheme] = useState<ThemeVariant>('light');
  
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');
    
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  return systemTheme;
};

// Theme animation hook
export const useThemeAnimation = (duration: number = 300) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const animateThemeChange = (callback: () => void) => {
    setIsTransitioning(true);
    callback();
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, duration);
  };
  
  return {
    isTransitioning,
    animateThemeChange,
  };
};

// Export types
export type { ThemeContextType, ThemeProviderProps };
