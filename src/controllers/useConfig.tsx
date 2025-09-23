/**
 * Configuration Controller
 * 
 * A configuration controller/hook for accessing and managing feature flags
 * and application configuration throughout the application.
 */

import { useState, useEffect, useContext, createContext, ReactNode } from 'react';
import { 
  FeaturesConfig, 
  FeatureConfig, 
  defaultFeaturesConfig, 
  developmentFeaturesConfig, 
  productionFeaturesConfig,
  getFeaturesConfig,
  isFeatureEnabled,
  getFeatureOptions 
} from '../config/features';

// Configuration context interface
export interface ConfigContextType {
  features: FeaturesConfig;
  environment: 'development' | 'production' | 'default';
  setEnvironment: (env: 'development' | 'production' | 'default') => void;
  isFeatureEnabled: (path: string) => boolean;
  getFeatureOptions: (path: string) => Record<string, any>;
  updateFeature: (path: string, config: Partial<FeatureConfig>) => void;
  resetFeatures: () => void;
  replaceFeatures: (features: FeaturesConfig) => void;
  loadFeaturesFromStorage: () => void;
  saveFeaturesToStorage: () => void;
}

// Configuration context
const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

// Configuration provider props
export interface ConfigProviderProps {
  children: ReactNode;
  defaultEnvironment?: 'development' | 'production' | 'default';
  storageKey?: string;
  enablePersistence?: boolean;
  enableRuntimeUpdates?: boolean;
}

// Configuration provider component
export const ConfigProvider: React.FC<ConfigProviderProps> = ({
  children,
  defaultEnvironment = 'default',
  storageKey = 'app-config',
  enablePersistence = true,
  enableRuntimeUpdates = true,
}) => {
  // State
  const [environment, setEnvironment] = useState<'development' | 'production' | 'default'>(defaultEnvironment);
  const [features, setFeatures] = useState<FeaturesConfig>(getFeaturesConfig(defaultEnvironment));

  // Load configuration from storage
  const loadFeaturesFromStorage = () => {
    if (typeof window === 'undefined' || !enablePersistence) {
      return;
    }
    
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsedConfig = JSON.parse(stored);
        if (parsedConfig.features) {
          setFeatures(parsedConfig.features);
        }
        if (parsedConfig.environment) {
          setEnvironment(parsedConfig.environment);
        }
      }
    } catch (error) {
      console.warn('Failed to load configuration from storage:', error);
    }
  };

  // Save configuration to storage
  const saveFeaturesToStorage = () => {
    if (typeof window === 'undefined' || !enablePersistence) {
      return;
    }
    
    try {
      const configToSave = {
        features,
        environment,
        timestamp: new Date().toISOString(),
      };
      localStorage.setItem(storageKey, JSON.stringify(configToSave));
    } catch (error) {
      console.warn('Failed to save configuration to storage:', error);
    }
  };

  // Initialize configuration
  useEffect(() => {
    loadFeaturesFromStorage();
  }, [storageKey, enablePersistence]);

  // Update features when environment changes
  useEffect(() => {
    if (!enableRuntimeUpdates) {
      return;
    }
    
    const newFeatures = getFeaturesConfig(environment);
    setFeatures(newFeatures);
  }, [environment, enableRuntimeUpdates]);

  // Auto-save configuration changes
  useEffect(() => {
    if (enablePersistence) {
      saveFeaturesToStorage();
    }
  }, [features, environment, enablePersistence]);

  // Configuration functions
  const setEnvironmentConfig = (env: 'development' | 'production' | 'default') => {
    setEnvironment(env);
    if (enableRuntimeUpdates) {
      const newFeatures = getFeaturesConfig(env);
      setFeatures(newFeatures);
    }
  };

  const isFeatureEnabledConfig = (path: string): boolean => {
    return isFeatureEnabled(features, path);
  };

  const getFeatureOptionsConfig = (path: string): Record<string, any> => {
    return getFeatureOptions(features, path);
  };

  const updateFeature = (path: string, config: Partial<FeatureConfig>) => {
    if (!enableRuntimeUpdates) {
      console.warn('Runtime feature updates are disabled');
      return;
    }
    
    setFeatures(prevFeatures => {
      const newFeatures = { ...prevFeatures };
      const keys = path.split('.');
      let current: any = newFeatures;
      
      // Navigate to the feature
      for (let i = 0; i < keys.length - 1; i++) {
        if (current && typeof current === 'object' && keys[i] in current) {
          current = current[keys[i]];
        } else {
          console.warn(`Feature path "${path}" not found`);
          return prevFeatures;
        }
      }
      
      // Update the feature
      const lastKey = keys[keys.length - 1];
      if (current && typeof current === 'object' && lastKey in current) {
        current[lastKey] = { ...current[lastKey], ...config };
      } else {
        console.warn(`Feature "${lastKey}" not found in path "${path}"`);
        return prevFeatures;
      }
      
      return newFeatures;
    });
  };

  const resetFeatures = () => {
    const defaultFeatures = getFeaturesConfig(environment);
    setFeatures(defaultFeatures);
  };

  const replaceFeatures = (newFeatures: FeaturesConfig) => {
    setFeatures(newFeatures);
  };

  // Context value
  const contextValue: ConfigContextType = {
    features,
    environment,
    setEnvironment: setEnvironmentConfig,
    isFeatureEnabled: isFeatureEnabledConfig,
    getFeatureOptions: getFeatureOptionsConfig,
    updateFeature,
    resetFeatures,
    replaceFeatures,
    loadFeaturesFromStorage,
    saveFeaturesToStorage,
  };

  return (
    <ConfigContext.Provider value={contextValue}>
      {children}
    </ConfigContext.Provider>
  );
};

// Configuration hook
export const useConfig = (): ConfigContextType => {
  const context = useContext(ConfigContext);
  
  if (context === undefined) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  
  return context;
};

// Feature flag hook
export const useFeatureFlag = (path: string) => {
  const { isFeatureEnabled, getFeatureOptions } = useConfig();
  
  return {
    enabled: isFeatureEnabled(path),
    options: getFeatureOptions(path),
  };
};

// Multiple feature flags hook
export const useFeatureFlags = (paths: string[]) => {
  const { isFeatureEnabled, getFeatureOptions } = useConfig();
  
  return paths.reduce((acc, path) => {
    acc[path] = {
      enabled: isFeatureEnabled(path),
      options: getFeatureOptions(path),
    };
    return acc;
  }, {} as Record<string, { enabled: boolean; options: Record<string, any> }>);
};

// Environment hook
export const useEnvironment = () => {
  const { environment, setEnvironment } = useConfig();
  
  return {
    environment,
    setEnvironment,
    isDevelopment: environment === 'development',
    isProduction: environment === 'production',
    isDefault: environment === 'default',
  };
};

// Configuration persistence hook
export const useConfigPersistence = (storageKey: string = 'app-config') => {
  const { features, environment, setEnvironment, replaceFeatures, saveFeaturesToStorage, loadFeaturesFromStorage } = useConfig();
  
  const saveConfig = () => {
    saveFeaturesToStorage();
  };
  
  const loadConfig = () => {
    loadFeaturesFromStorage();
  };
  
  const clearConfig = () => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem(storageKey);
      } catch (error) {
        console.warn('Failed to clear configuration from storage:', error);
      }
    }
  };
  
  const exportConfig = () => {
    const configToExport = {
      features,
      environment,
      timestamp: new Date().toISOString(),
      version: '1.0.0',
    };
    
    const blob = new Blob([JSON.stringify(configToExport, null, 2)], {
      type: 'application/json',
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `app-config-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const importConfig = (file: File): Promise<void> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const config = JSON.parse(event.target?.result as string);
          
          if (config.features) {
            replaceFeatures(config.features);
          }
          
          if (config.environment) {
            setEnvironment(config.environment);
          }
          
          resolve();
        } catch (error) {
          reject(new Error('Invalid configuration file'));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read configuration file'));
      };
      
      reader.readAsText(file);
    });
  };
  
  return {
    saveConfig,
    loadConfig,
    clearConfig,
    exportConfig,
    importConfig,
  };
};

// Configuration validation hook
export const useConfigValidation = () => {
  const { features } = useConfig();
  
  const validateFeaturePath = (path: string): boolean => {
    const keys = path.split('.');
    let current: any = features;
    
    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        return false;
      }
    }
    
    return true;
  };
  
  const getAvailableFeaturePaths = (): string[] => {
    const paths: string[] = [];
    
    const traverse = (obj: any, currentPath: string = '') => {
      Object.keys(obj).forEach(key => {
        const newPath = currentPath ? `${currentPath}.${key}` : key;
        
        if (obj[key] && typeof obj[key] === 'object' && 'enabled' in obj[key]) {
          paths.push(newPath);
        } else if (obj[key] && typeof obj[key] === 'object') {
          traverse(obj[key], newPath);
        }
      });
    };
    
    traverse(features);
    return paths;
  };
  
  const validateConfiguration = (): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    // Check for required features
    const requiredFeatures = [
      'table.sorting',
      'table.filtering',
      'table.pagination',
      'ingredient.ingredientCreation',
      'ingredient.ingredientEditing',
    ];
    
    requiredFeatures.forEach(featurePath => {
      if (!validateFeaturePath(featurePath)) {
        errors.push(`Required feature "${featurePath}" not found`);
      }
    });
    
    return {
      isValid: errors.length === 0,
      errors,
    };
  };
  
  return {
    validateFeaturePath,
    getAvailableFeaturePaths,
    validateConfiguration,
  };
};

// Configuration analytics hook
export const useConfigAnalytics = () => {
  const { features } = useConfig();
  
  const getFeatureUsageStats = () => {
    const stats = {
      totalFeatures: 0,
      enabledFeatures: 0,
      disabledFeatures: 0,
      byCategory: {} as Record<string, { total: number; enabled: number; disabled: number }>,
    };
    
    const traverse = (obj: any, category: string = '') => {
      Object.keys(obj).forEach(key => {
        const newCategory = category ? `${category}.${key}` : key;
        
        if (obj[key] && typeof obj[key] === 'object' && 'enabled' in obj[key]) {
          stats.totalFeatures++;
          if (obj[key].enabled) {
            stats.enabledFeatures++;
          } else {
            stats.disabledFeatures++;
          }
          
          if (!stats.byCategory[category]) {
            stats.byCategory[category] = { total: 0, enabled: 0, disabled: 0 };
          }
          stats.byCategory[category].total++;
          if (obj[key].enabled) {
            stats.byCategory[category].enabled++;
          } else {
            stats.byCategory[category].disabled++;
          }
        } else if (obj[key] && typeof obj[key] === 'object') {
          traverse(obj[key], newCategory);
        }
      });
    };
    
    traverse(features);
    return stats;
  };
  
  const getFeatureDependencies = (featurePath: string): string[] => {
    // This would be implemented based on your specific feature dependency rules
    const dependencies: string[] = [];
    
    // Example: table features might depend on basic table functionality
    if (featurePath.startsWith('table.')) {
      dependencies.push('table.sorting', 'table.filtering');
    }
    
    return dependencies;
  };
  
  return {
    getFeatureUsageStats,
    getFeatureDependencies,
  };
};

// Export types and components
export type { ConfigContextType, ConfigProviderProps };
export { ConfigProvider, useConfig, useFeatureFlag, useFeatureFlags, useEnvironment, useConfigPersistence, useConfigValidation, useConfigAnalytics };
