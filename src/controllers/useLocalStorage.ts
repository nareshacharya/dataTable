/**
 * Local Storage Controller
 * 
 * A local storage controller/hook for persisting user preferences, table state,
 * and other client-side data with error handling and type safety.
 */

import { useState, useEffect, useCallback } from 'react';

// Storage item interface
export interface StorageItem<T = any> {
  value: T;
  timestamp: number;
  version: string;
  expiresAt?: number;
}

// Storage options
export interface StorageOptions {
  version?: string;
  expiresIn?: number; // milliseconds
  compress?: boolean;
  encrypt?: boolean;
  validate?: (value: any) => boolean;
}

// Storage error types
export class StorageError extends Error {
  constructor(
    message: string,
    public code: 'QUOTA_EXCEEDED' | 'INVALID_DATA' | 'EXPIRED' | 'VERSION_MISMATCH' | 'UNKNOWN',
    public key?: string
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

// Local storage hook
export const useLocalStorage = <T>(
  key: string,
  initialValue: T,
  options: StorageOptions = {}
) => {
  const {
    version = '1.0.0',
    expiresIn,
    compress = false,
    encrypt = false,
    validate,
  } = options;

  // State
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = getItemFromStorage<T>(key, { version, validate });
      return item !== null ? item : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Set value function
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        
        // Validate value if validator is provided
        if (validate && !validate(valueToStore)) {
          throw new StorageError('Invalid data format', 'INVALID_DATA', key);
        }
        
        setStoredValue(valueToStore);
        
        // Create storage item
        const storageItem: StorageItem<T> = {
          value: valueToStore,
          timestamp: Date.now(),
          version,
          expiresAt: expiresIn ? Date.now() + expiresIn : undefined,
        };
        
        // Compress if enabled
        const dataToStore = compress ? compressData(storageItem) : storageItem;
        
        // Encrypt if enabled
        const finalData = encrypt ? encryptData(JSON.stringify(dataToStore)) : JSON.stringify(dataToStore);
        
        localStorage.setItem(key, finalData);
      } catch (error) {
        if (error instanceof StorageError) {
          throw error;
        }
        throw new StorageError(
          `Failed to set localStorage key "${key}"`,
          'UNKNOWN',
          key
        );
      }
    },
    [key, storedValue, version, expiresIn, compress, encrypt, validate]
  );

  // Remove value function
  const removeValue = useCallback(() => {
    try {
      localStorage.removeItem(key);
      setStoredValue(initialValue);
    } catch (error) {
      throw new StorageError(
        `Failed to remove localStorage key "${key}"`,
        'UNKNOWN',
        key
      );
    }
  }, [key, initialValue]);

  // Clear all storage function
  const clearStorage = useCallback(() => {
    try {
      localStorage.clear();
      setStoredValue(initialValue);
    } catch (error) {
      throw new StorageError('Failed to clear localStorage', 'UNKNOWN');
    }
  }, [initialValue]);

  // Get storage info function
  const getStorageInfo = useCallback(() => {
    try {
      const item = localStorage.getItem(key);
      if (!item) return null;
      
      const parsed = JSON.parse(item);
      return {
        key,
        size: item.length,
        timestamp: parsed.timestamp || Date.now(),
        version: parsed.version || 'unknown',
        expiresAt: parsed.expiresAt,
        isExpired: parsed.expiresAt ? Date.now() > parsed.expiresAt : false,
      };
    } catch (error) {
      return null;
    }
  }, [key]);

  return {
    value: storedValue,
    setValue,
    removeValue,
    clearStorage,
    getStorageInfo,
  };
};

// Get item from storage helper
function getItemFromStorage<T>(
  key: string,
  options: { version?: string; validate?: (value: any) => boolean }
): T | null {
  try {
    const item = localStorage.getItem(key);
    if (!item) return null;
    
    let parsed: StorageItem<T>;
    
    try {
      parsed = JSON.parse(item);
    } catch {
      // Try to decrypt if it's encrypted
      try {
        const decrypted = decryptData(item);
        parsed = JSON.parse(decrypted);
      } catch {
        throw new StorageError('Invalid data format', 'INVALID_DATA', key);
      }
    }
    
    // Check if data is compressed
    if (parsed && typeof parsed === 'object' && 'compressed' in parsed) {
      parsed = decompressData(parsed);
    }
    
    // Check version compatibility
    if (options.version && parsed.version !== options.version) {
      console.warn(`Version mismatch for key "${key}": expected ${options.version}, got ${parsed.version}`);
    }
    
    // Check expiration
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(key);
      throw new StorageError('Data has expired', 'EXPIRED', key);
    }
    
    // Validate data
    if (options.validate && !options.validate(parsed.value)) {
      throw new StorageError('Invalid data format', 'INVALID_DATA', key);
    }
    
    return parsed.value;
  } catch (error) {
    if (error instanceof StorageError) {
      throw error;
    }
    throw new StorageError(
      `Failed to read localStorage key "${key}"`,
      'UNKNOWN',
      key
    );
  }
}

// Compress data helper
function compressData<T>(data: StorageItem<T>): any {
  // Simple compression using JSON stringify with replacer
  // In a real implementation, you might use a compression library like pako
  return {
    compressed: true,
    data: JSON.stringify(data),
  };
}

// Decompress data helper
function decompressData<T>(compressed: any): StorageItem<T> {
  if (!compressed.compressed) {
    return compressed;
  }
  
  try {
    return JSON.parse(compressed.data);
  } catch {
    throw new StorageError('Failed to decompress data', 'INVALID_DATA');
  }
}

// Encrypt data helper
function encryptData(data: string): string {
  // Simple base64 encoding for demonstration
  // In a real implementation, you would use proper encryption
  return btoa(data);
}

// Decrypt data helper
function decryptData(encrypted: string): string {
  try {
    return atob(encrypted);
  } catch {
    throw new StorageError('Failed to decrypt data', 'INVALID_DATA');
  }
}

// Storage manager hook
export const useStorageManager = () => {
  const [storageInfo, setStorageInfo] = useState<{
    used: number;
    available: number;
    total: number;
    percentage: number;
  }>({
    used: 0,
    available: 0,
    total: 0,
    percentage: 0,
  });

  // Get storage usage
  const getStorageUsage = useCallback(() => {
    try {
      let used = 0;
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length;
        }
      }
      
      // Estimate available storage (most browsers have 5-10MB limit)
      const total = 5 * 1024 * 1024; // 5MB
      const available = total - used;
      const percentage = (used / total) * 100;
      
      setStorageInfo({ used, available, total, percentage });
      
      return { used, available, total, percentage };
    } catch (error) {
      console.warn('Failed to get storage usage:', error);
      return { used: 0, available: 0, total: 0, percentage: 0 };
    }
  }, []);

  // Get all storage keys
  const getAllKeys = useCallback(() => {
    try {
      return Object.keys(localStorage);
    } catch (error) {
      console.warn('Failed to get storage keys:', error);
      return [];
    }
  }, []);

  // Get storage size for a specific key
  const getKeySize = useCallback((key: string) => {
    try {
      const item = localStorage.getItem(key);
      return item ? item.length + key.length : 0;
    } catch (error) {
      console.warn(`Failed to get size for key "${key}":`, error);
      return 0;
    }
  }, []);

  // Clean up expired items
  const cleanupExpiredItems = useCallback(() => {
    try {
      const keys = Object.keys(localStorage);
      let cleanedCount = 0;
      
      keys.forEach(key => {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            const parsed = JSON.parse(item);
            if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
              localStorage.removeItem(key);
              cleanedCount++;
            }
          }
        } catch {
          // Skip invalid items
        }
      });
      
      return cleanedCount;
    } catch (error) {
      console.warn('Failed to cleanup expired items:', error);
      return 0;
    }
  }, []);

  // Export storage data
  const exportStorage = useCallback(() => {
    try {
      const data: Record<string, any> = {};
      const keys = Object.keys(localStorage);
      
      keys.forEach(key => {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            data[key] = JSON.parse(item);
          }
        } catch {
          data[key] = item;
        }
      });
      
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      });
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `storage-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      return true;
    } catch (error) {
      console.warn('Failed to export storage:', error);
      return false;
    }
  }, []);

  // Import storage data
  const importStorage = useCallback((file: File): Promise<boolean> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          
          Object.keys(data).forEach(key => {
            try {
              localStorage.setItem(key, JSON.stringify(data[key]));
            } catch (error) {
              console.warn(`Failed to import key "${key}":`, error);
            }
          });
          
          resolve(true);
        } catch (error) {
          reject(new Error('Invalid storage backup file'));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read storage backup file'));
      };
      
      reader.readAsText(file);
    });
  }, []);

  // Update storage info on mount
  useEffect(() => {
    getStorageUsage();
  }, [getStorageUsage]);

  return {
    storageInfo,
    getStorageUsage,
    getAllKeys,
    getKeySize,
    cleanupExpiredItems,
    exportStorage,
    importStorage,
  };
};

// Storage persistence hook for specific data types
export const useStoragePersistence = <T>(
  key: string,
  initialValue: T,
  options: StorageOptions = {}
) => {
  const { value, setValue, removeValue, getStorageInfo } = useLocalStorage(
    key,
    initialValue,
    options
  );

  // Auto-save function
  const autoSave = useCallback(
    (newValue: T) => {
      setValue(newValue);
    },
    [setValue]
  );

  // Load function
  const load = useCallback(() => {
    return value;
  }, [value]);

  // Save function
  const save = useCallback(
    (newValue: T) => {
      setValue(newValue);
    },
    [setValue]
  );

  // Clear function
  const clear = useCallback(() => {
    removeValue();
  }, [removeValue]);

  // Check if data exists
  const exists = useCallback(() => {
    const info = getStorageInfo();
    return info !== null;
  }, [getStorageInfo]);

  // Get data age
  const getAge = useCallback(() => {
    const info = getStorageInfo();
    if (!info) return null;
    return Date.now() - info.timestamp;
  }, [getStorageInfo]);

  return {
    value,
    autoSave,
    load,
    save,
    clear,
    exists,
    getAge,
    getStorageInfo,
  };
};

// Storage validation utilities
export const storageValidation = {
  // Validate JSON data
  validateJSON: (data: string): boolean => {
    try {
      JSON.parse(data);
      return true;
    } catch {
      return false;
    }
  },
  
  // Validate storage quota
  validateQuota: (data: string): boolean => {
    try {
      const testKey = '__quota_test__';
      localStorage.setItem(testKey, data);
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  },
  
  // Validate data size
  validateSize: (data: string, maxSize: number = 1024 * 1024): boolean => {
    return data.length <= maxSize;
  },
};

// Export types
export type { StorageItem, StorageOptions };
