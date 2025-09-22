/**
 * Cache Service
 * 
 * This service provides intelligent caching for API responses, user preferences,
 * and table state. It includes cache invalidation strategies, TTL management,
 * and storage optimization for better performance.
 */

import { ApiCacheEntry } from '../models/api';
import { STORAGE_CONSTANTS } from '../constants';

export interface CacheServiceConfig {
  enabled?: boolean;
  defaultTTL?: number;
  maxSize?: number;
  storageType?: 'memory' | 'localStorage' | 'sessionStorage';
  compressionEnabled?: boolean;
  encryptionEnabled?: boolean;
  version?: string;
}

export interface CacheStats {
  hits: number;
  misses: number;
  hitRate: number;
  totalEntries: number;
  totalSize: number;
  evictions: number;
  lastCleanup: Date;
}

export class CacheService {
  private config: CacheServiceConfig;
  private memoryCache: Map<string, ApiCacheEntry> = new Map();
  private cleanupInterval: NodeJS.Timeout | null = null;
  private stats: CacheStats = {
    hits: 0,
    misses: 0,
    hitRate: 0,
    totalEntries: 0,
    totalSize: 0,
    evictions: 0,
    lastCleanup: new Date()
  };

  constructor(config: CacheServiceConfig = {}) {
    this.config = {
      enabled: true,
      defaultTTL: 5 * 60 * 1000, // 5 minutes
      maxSize: 1000,
      storageType: 'memory',
      compressionEnabled: false,
      encryptionEnabled: false,
      version: '1.0.0',
      ...config
    };

    this.setupCleanupInterval();
  }

  /**
   * Get value from cache
   */
  async get<T>(key: string): Promise<T | null> {
    if (!this.config.enabled) return null;

    try {
      const entry = await this.getEntry(key);
      
      if (!entry) {
        this.stats.misses++;
        this.updateHitRate();
        return null;
      }

      // Check if entry has expired
      if (this.isExpired(entry)) {
        await this.delete(key);
        this.stats.misses++;
        this.updateHitRate();
        return null;
      }

      // Update hit count and access time
      entry.hits++;
      await this.setEntry(key, entry);

      this.stats.hits++;
      this.updateHitRate();

      return entry.data as T;
    } catch (error) {
      console.error('Cache get error:', error);
      this.stats.misses++;
      this.updateHitRate();
      return null;
    }
  }

  /**
   * Set value in cache
   */
  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    if (!this.config.enabled) return;

    try {
      const entry: ApiCacheEntry<T> = {
        key,
        data: value,
        timestamp: new Date(),
        ttl: ttl || this.config.defaultTTL!,
        hits: 0
      };

      await this.setEntry(key, entry);
      this.stats.totalEntries++;

      // Check if we need to evict entries
      await this.checkAndEvict();
    } catch (error) {
      console.error('Cache set error:', error);
    }
  }

  /**
   * Delete value from cache
   */
  async delete(key: string): Promise<boolean> {
    if (!this.config.enabled) return false;

    try {
      const existed = await this.deleteEntry(key);
      if (existed) {
        this.stats.totalEntries--;
      }
      return existed;
    } catch (error) {
      console.error('Cache delete error:', error);
      return false;
    }
  }

  /**
   * Delete multiple keys matching a pattern
   */
  async deletePattern(pattern: string): Promise<number> {
    if (!this.config.enabled) return 0;

    try {
      const keys = await this.getKeysMatchingPattern(pattern);
      let deletedCount = 0;

      for (const key of keys) {
        if (await this.delete(key)) {
          deletedCount++;
        }
      }

      return deletedCount;
    } catch (error) {
      console.error('Cache delete pattern error:', error);
      return 0;
    }
  }

  /**
   * Clear all cache entries
   */
  async clear(): Promise<void> {
    if (!this.config.enabled) return;

    try {
      if (this.config.storageType === 'memory') {
        this.memoryCache.clear();
      } else {
        const keys = await this.getAllKeys();
        for (const key of keys) {
          await this.deleteEntry(key);
        }
      }

      this.stats.totalEntries = 0;
      this.stats.totalSize = 0;
    } catch (error) {
      console.error('Cache clear error:', error);
    }
  }

  /**
   * Check if key exists in cache
   */
  async has(key: string): Promise<boolean> {
    if (!this.config.enabled) return false;

    try {
      const entry = await this.getEntry(key);
      return entry !== null && !this.isExpired(entry);
    } catch (error) {
      console.error('Cache has error:', error);
      return false;
    }
  }

  /**
   * Get cache statistics
   */
  getStats(): CacheStats {
    return { ...this.stats };
  }

  /**
   * Get cache size in bytes
   */
  async getSize(): Promise<number> {
    if (!this.config.enabled) return 0;

    try {
      if (this.config.storageType === 'memory') {
        return this.memoryCache.size;
      } else {
        const keys = await this.getAllKeys();
        let totalSize = 0;
        
        for (const key of keys) {
          const entry = await this.getEntry(key);
          if (entry) {
            totalSize += this.calculateEntrySize(entry);
          }
        }
        
        return totalSize;
      }
    } catch (error) {
      console.error('Cache size error:', error);
      return 0;
    }
  }

  /**
   * Cleanup expired entries
   */
  async cleanup(): Promise<number> {
    if (!this.config.enabled) return 0;

    try {
      const keys = await this.getAllKeys();
      let cleanedCount = 0;

      for (const key of keys) {
        const entry = await this.getEntry(key);
        if (entry && this.isExpired(entry)) {
          await this.delete(key);
          cleanedCount++;
        }
      }

      this.stats.lastCleanup = new Date();
      return cleanedCount;
    } catch (error) {
      console.error('Cache cleanup error:', error);
      return 0;
    }
  }

  /**
   * Update cache configuration
   */
  updateConfig(config: Partial<CacheServiceConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get cache configuration
   */
  getConfig(): CacheServiceConfig {
    return { ...this.config };
  }

  /**
   * Get cache entry from storage
   */
  private async getEntry(key: string): Promise<ApiCacheEntry | null> {
    try {
      if (this.config.storageType === 'memory') {
        return this.memoryCache.get(key) || null;
      } else {
        const storage = this.getStorage();
        const data = storage.getItem(this.getStorageKey(key));
        
        if (!data) return null;
        
        const entry = JSON.parse(data);
        
        // Convert timestamp back to Date
        entry.timestamp = new Date(entry.timestamp);
        
        return entry;
      }
    } catch (error) {
      console.error('Get entry error:', error);
      return null;
    }
  }

  /**
   * Set cache entry in storage
   */
  private async setEntry(key: string, entry: ApiCacheEntry): Promise<void> {
    try {
      if (this.config.storageType === 'memory') {
        this.memoryCache.set(key, entry);
      } else {
        const storage = this.getStorage();
        const data = JSON.stringify(entry);
        
        // Check storage size limits
        if (data.length > STORAGE_CONSTANTS.LIMITS.MAX_VALUE_LENGTH) {
          console.warn(`Cache entry too large: ${key}`);
          return;
        }
        
        storage.setItem(this.getStorageKey(key), data);
      }
    } catch (error) {
      console.error('Set entry error:', error);
    }
  }

  /**
   * Delete cache entry from storage
   */
  private async deleteEntry(key: string): Promise<boolean> {
    try {
      if (this.config.storageType === 'memory') {
        return this.memoryCache.delete(key);
      } else {
        const storage = this.getStorage();
        const storageKey = this.getStorageKey(key);
        
        if (storage.getItem(storageKey)) {
          storage.removeItem(storageKey);
          return true;
        }
        
        return false;
      }
    } catch (error) {
      console.error('Delete entry error:', error);
      return false;
    }
  }

  /**
   * Get all cache keys
   */
  private async getAllKeys(): Promise<string[]> {
    try {
      if (this.config.storageType === 'memory') {
        return Array.from(this.memoryCache.keys());
      } else {
        const storage = this.getStorage();
        const keys: string[] = [];
        const prefix = this.getStorageKeyPrefix();
        
        for (let i = 0; i < storage.length; i++) {
          const key = storage.key(i);
          if (key && key.startsWith(prefix)) {
            keys.push(key.substring(prefix.length));
          }
        }
        
        return keys;
      }
    } catch (error) {
      console.error('Get all keys error:', error);
      return [];
    }
  }

  /**
   * Get keys matching a pattern
   */
  private async getKeysMatchingPattern(pattern: string): Promise<string[]> {
    try {
      const allKeys = await this.getAllKeys();
      
      // Convert glob pattern to regex
      const regexPattern = pattern
        .replace(/\*/g, '.*')
        .replace(/\?/g, '.');
      
      const regex = new RegExp(`^${regexPattern}$`);
      
      return allKeys.filter(key => regex.test(key));
    } catch (error) {
      console.error('Get keys matching pattern error:', error);
      return [];
    }
  }

  /**
   * Check if cache entry is expired
   */
  private isExpired(entry: ApiCacheEntry): boolean {
    const now = new Date().getTime();
    const entryTime = entry.timestamp.getTime();
    return (now - entryTime) > entry.ttl;
  }

  /**
   * Check if we need to evict entries
   */
  private async checkAndEvict(): Promise<void> {
    if (this.config.storageType === 'memory') {
      if (this.memoryCache.size > this.config.maxSize!) {
        await this.evictLRU();
      }
    } else {
      const keys = await this.getAllKeys();
      if (keys.length > this.config.maxSize!) {
        await this.evictLRU();
      }
    }
  }

  /**
   * Evict least recently used entries
   */
  private async evictLRU(): Promise<void> {
    try {
      const keys = await this.getAllKeys();
      const entries: Array<{ key: string; entry: ApiCacheEntry }> = [];
      
      for (const key of keys) {
        const entry = await this.getEntry(key);
        if (entry) {
          entries.push({ key, entry });
        }
      }
      
      // Sort by last access time (hits * timestamp)
      entries.sort((a, b) => {
        const aScore = a.entry.hits * a.entry.timestamp.getTime();
        const bScore = b.entry.hits * b.entry.timestamp.getTime();
        return aScore - bScore;
      });
      
      // Remove oldest entries
      const toRemove = entries.slice(0, Math.floor(entries.length * 0.1)); // Remove 10%
      
      for (const { key } of toRemove) {
        await this.delete(key);
        this.stats.evictions++;
      }
    } catch (error) {
      console.error('Evict LRU error:', error);
    }
  }

  /**
   * Calculate entry size in bytes
   */
  private calculateEntrySize(entry: ApiCacheEntry): number {
    return JSON.stringify(entry).length * 2; // Rough estimate (UTF-16)
  }

  /**
   * Update hit rate statistic
   */
  private updateHitRate(): void {
    const total = this.stats.hits + this.stats.misses;
    this.stats.hitRate = total > 0 ? this.stats.hits / total : 0;
  }

  /**
   * Get storage instance
   */
  private getStorage(): Storage {
    switch (this.config.storageType) {
      case 'localStorage':
        return localStorage;
      case 'sessionStorage':
        return sessionStorage;
      default:
        throw new Error('Invalid storage type for non-memory cache');
    }
  }

  /**
   * Get storage key with prefix
   */
  private getStorageKey(key: string): string {
    return `${this.getStorageKeyPrefix()}${key}`;
  }

  /**
   * Get storage key prefix
   */
  private getStorageKeyPrefix(): string {
    return `cache_${this.config.version}_`;
  }

  /**
   * Setup automatic cleanup interval
   */
  private setupCleanupInterval(): void {
    // Only setup cleanup interval in browser contexts or when explicitly enabled
    if (typeof window !== 'undefined' || this.config.enabled) {
      // Cleanup every 5 minutes
      this.cleanupInterval = setInterval(async () => {
        await this.cleanup();
      }, 5 * 60 * 1000);
    }
  }

  /**
   * Dispose of the cache service and cleanup resources
   */
  dispose(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
    }
    
    // Clear all cache entries
    this.memoryCache.clear();
    
    // Reset stats
    this.stats = {
      hits: 0,
      misses: 0,
      hitRate: 0,
      totalEntries: 0,
      totalSize: 0,
      evictions: 0,
      lastCleanup: new Date()
    };
  }
}

// Export service instance factory
export const createCacheService = (config?: CacheServiceConfig): CacheService => {
  return new CacheService(config);
};

// Export default service instance
export const cacheService = new CacheService();
