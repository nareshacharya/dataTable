/**
 * Services Index
 * 
 * This file exports all service modules and provides a centralized service factory
 * for dependency injection and service configuration.
 */

export { IngredientService, createIngredientService, ingredientService } from './ingredientService';
export { ApiClient, createApiClient, apiClient } from './apiClient';
export { MockDataService, createMockDataService, mockDataService } from './mockDataService';
export { CacheService, createCacheService, cacheService } from './cacheService';

// Service factory for dependency injection
export interface ServiceFactoryConfig {
  ingredientService?: {
    useMockData?: boolean;
    cacheEnabled?: boolean;
    cacheTTL?: number;
  };
  apiClient?: {
    baseURL?: string;
    timeout?: number;
    retries?: number;
    retryDelay?: number;
    defaultHeaders?: Record<string, string>;
    cacheEnabled?: boolean;
    cacheTTL?: number;
  };
  mockDataService?: {
    enableRandomization?: boolean;
    delaySimulation?: boolean;
    delayRange?: [number, number];
    errorSimulation?: boolean;
    errorRate?: number;
  };
  cacheService?: {
    enabled?: boolean;
    defaultTTL?: number;
    maxSize?: number;
    storageType?: 'memory' | 'localStorage' | 'sessionStorage';
    compressionEnabled?: boolean;
    encryptionEnabled?: boolean;
    version?: string;
  };
}

export class ServiceFactory {
  private static instance: ServiceFactory;
  private services: Map<string, any> = new Map();

  private constructor() {}

  static getInstance(): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory();
    }
    return ServiceFactory.instance;
  }

  /**
   * Initialize all services with configuration
   */
  initializeServices(config: ServiceFactoryConfig = {}): void {
    // Initialize cache service first
    const cacheService = new (require('./cacheService').CacheService)(config.cacheService);
    this.services.set('cacheService', cacheService);

    // Initialize API client
    const apiClient = new (require('./apiClient').ApiClient)({
      ...config.apiClient,
      cacheService
    });
    this.services.set('apiClient', apiClient);

    // Initialize mock data service
    const mockDataService = new (require('./mockDataService').MockDataService)(config.mockDataService);
    this.services.set('mockDataService', mockDataService);

    // Initialize ingredient service
    const ingredientService = new (require('./ingredientService').IngredientService)({
      ...config.ingredientService,
      apiClient,
      cacheService,
      mockDataService
    });
    this.services.set('ingredientService', ingredientService);
  }

  /**
   * Get service by name
   */
  getService<T>(name: string): T | null {
    return this.services.get(name) || null;
  }

  /**
   * Get ingredient service
   */
  getIngredientService(): any {
    return this.getService('ingredientService');
  }

  /**
   * Get API client
   */
  getApiClient(): any {
    return this.getService('apiClient');
  }

  /**
   * Get mock data service
   */
  getMockDataService(): any {
    return this.getService('mockDataService');
  }

  /**
   * Get cache service
   */
  getCacheService(): any {
    return this.getService('cacheService');
  }

  /**
   * Update service configuration
   */
  updateServiceConfig(serviceName: string, config: any): void {
    const service = this.services.get(serviceName);
    if (service && typeof service.updateConfig === 'function') {
      service.updateConfig(config);
    }
  }

  /**
   * Clear all services
   */
  clearServices(): void {
    this.services.clear();
  }

  /**
   * Get all service names
   */
  getServiceNames(): string[] {
    return Array.from(this.services.keys());
  }

  /**
   * Check if service exists
   */
  hasService(name: string): boolean {
    return this.services.has(name);
  }
}

// Export service factory instance
export const serviceFactory = ServiceFactory.getInstance();

// Export default service instances
export { ingredientService } from './ingredientService';
export { apiClient } from './apiClient';
export { mockDataService } from './mockDataService';
export { cacheService } from './cacheService';
