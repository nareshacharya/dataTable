/**
 * Ingredient Data Service
 * 
 * This service provides comprehensive CRUD operations, search, filtering,
 * and hierarchical data management for ingredients. It handles all the
 * complex ingredient attributes defined in the models and provides
 * a robust API abstraction layer.
 */

import { 
  Ingredient, 
  IngredientSearchCriteria, 
  IngredientSearchResult,
  IngredientCategory,
  SubIngredient,
  IngredientBatch,
  IngredientUsage,
  IngredientComparison
} from '../models/ingredient';
import { 
  ApiSuccessResponse, 
  ApiPaginatedResponse, 
  ApiRequestOptions 
} from '../models/api';
import { ApiClient } from './apiClient';
import { CacheService } from './cacheService';
import { MockDataService } from './mockDataService';
import { API_CONSTANTS } from '../constants';

export interface IngredientServiceConfig {
  useMockData?: boolean;
  cacheEnabled?: boolean;
  cacheTTL?: number;
  apiClient?: ApiClient;
  cacheService?: CacheService;
  mockDataService?: MockDataService;
}

export class IngredientService {
  private apiClient: ApiClient;
  private cacheService: CacheService;
  private mockDataService: MockDataService;
  private config: IngredientServiceConfig;

  constructor(config: IngredientServiceConfig = {}) {
    this.config = {
      useMockData: process.env.NODE_ENV === 'development',
      cacheEnabled: true,
      cacheTTL: 5 * 60 * 1000, // 5 minutes
      ...config
    };

    this.apiClient = config.apiClient || new ApiClient();
    this.cacheService = config.cacheService || new CacheService();
    this.mockDataService = config.mockDataService || new MockDataService();
  }

  /**
   * Get all ingredients with pagination and filtering
   */
  async getIngredients(
    criteria: IngredientSearchCriteria = {},
    options: ApiRequestOptions = {}
  ): Promise<ApiPaginatedResponse<Ingredient>> {
    const cacheKey = `ingredients:${JSON.stringify(criteria)}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiPaginatedResponse<Ingredient>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiPaginatedResponse<Ingredient>;

    if (this.config.useMockData) {
      response = await this.mockDataService.getIngredients(criteria);
    } else {
      const params = this.buildSearchParams(criteria);
      const raw = await this.apiClient.get<Ingredient[]>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}`,
        { ...options, params }
      );
      const pagination = { 
        page: criteria.offset ? Math.floor(criteria.offset / (criteria.limit || 10)) + 1 : 1, 
        pageSize: criteria.limit || 10, 
        totalItems: raw.data.length, 
        totalPages: 1, 
        hasNext: false, 
        hasPrevious: false 
      };
      response = { 
        ...raw, 
        data: raw.data, 
        meta: { 
          ...raw.meta, 
          pagination 
        } 
      };
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Get a single ingredient by ID
   */
  async getIngredient(
    id: string,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<Ingredient>> {
    const cacheKey = `ingredient:${id}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<Ingredient>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<Ingredient>;

    if (this.config.useMockData) {
      response = await this.mockDataService.getIngredient(id);
    } else {
      response = await this.apiClient.get<Ingredient>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/${id}`,
        options
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Create a new ingredient
   */
  async createIngredient(
    ingredient: Partial<Ingredient>,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<Ingredient>> {
    const response = await this.apiClient.post<Ingredient>(
      API_CONSTANTS.ENDPOINTS.INGREDIENTS,
      ingredient,
      options
    );

    // Invalidate related cache entries
    if (this.config.cacheEnabled) {
      await this.invalidateIngredientCache();
    }

    return response;
  }

  /**
   * Update an existing ingredient
   */
  async updateIngredient(
    id: string,
    updates: Partial<Ingredient>,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<Ingredient>> {
    const response = await this.apiClient.put<Ingredient>(
      `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/${id}`,
      updates,
      options
    );

    // Invalidate related cache entries
    if (this.config.cacheEnabled) {
      await this.invalidateIngredientCache(id);
    }

    return response;
  }

  /**
   * Delete an ingredient
   */
  async deleteIngredient(
    id: string,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<void>> {
    const response = await this.apiClient.delete<void>(
      `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/${id}`,
      options
    );

    // Invalidate related cache entries
    if (this.config.cacheEnabled) {
      await this.invalidateIngredientCache(id);
    }

    return response;
  }

  /**
   * Search ingredients with advanced criteria
   */
  async searchIngredients(
    criteria: IngredientSearchCriteria,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<IngredientSearchResult>> {
    const cacheKey = `search:${JSON.stringify(criteria)}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<IngredientSearchResult>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<IngredientSearchResult>;

    if (this.config.useMockData) {
      response = await this.mockDataService.searchIngredients(criteria);
    } else {
      const params = this.buildSearchParams(criteria);
      response = await this.apiClient.get<IngredientSearchResult>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/search`,
        { ...options, params }
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Get ingredient categories
   */
  async getCategories(
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<IngredientCategory[]>> {
    const cacheKey = 'ingredient-categories';
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<IngredientCategory[]>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<IngredientCategory[]>;

    if (this.config.useMockData) {
      response = await this.mockDataService.getCategories();
    } else {
      response = await this.apiClient.get<IngredientCategory[]>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/categories`,
        options
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Get sub-ingredients for a parent ingredient
   */
  async getSubIngredients(
    parentId: string,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<SubIngredient[]>> {
    const cacheKey = `sub-ingredients:${parentId}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<SubIngredient[]>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<SubIngredient[]>;

    if (this.config.useMockData) {
      response = await this.mockDataService.getSubIngredients(parentId);
    } else {
      response = await this.apiClient.get<SubIngredient[]>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/${parentId}/sub-ingredients`,
        options
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Get ingredient batches
   */
  async getIngredientBatches(
    ingredientId: string,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<IngredientBatch[]>> {
    const cacheKey = `ingredient-batches:${ingredientId}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<IngredientBatch[]>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<IngredientBatch[]>;

    if (this.config.useMockData) {
      response = await this.mockDataService.getIngredientBatches(ingredientId);
    } else {
      response = await this.apiClient.get<IngredientBatch[]>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/${ingredientId}/batches`,
        options
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Get ingredient usage history
   */
  async getIngredientUsage(
    ingredientId: string,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<IngredientUsage[]>> {
    const cacheKey = `ingredient-usage:${ingredientId}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<IngredientUsage[]>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<IngredientUsage[]>;

    if (this.config.useMockData) {
      response = await this.mockDataService.getIngredientUsage(ingredientId);
    } else {
      response = await this.apiClient.get<IngredientUsage[]>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/${ingredientId}/usage`,
        options
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Compare multiple ingredients
   */
  async compareIngredients(
    ingredientIds: string[],
    criteria: string[],
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<IngredientComparison>> {
    const cacheKey = `compare:${ingredientIds.join(',')}:${criteria.join(',')}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<IngredientComparison>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<IngredientComparison>;

    if (this.config.useMockData) {
      response = await this.mockDataService.compareIngredients(ingredientIds, criteria);
    } else {
      response = await this.apiClient.post<IngredientComparison>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/compare`,
        { ingredientIds, criteria },
        options
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Batch operations for multiple ingredients
   */
  async batchUpdateIngredients(
    updates: Array<{ id: string; updates: Partial<Ingredient> }>,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<Ingredient[]>> {
    const response = await this.apiClient.post<Ingredient[]>(
      `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/batch-update`,
      { updates },
      options
    );

    // Invalidate cache for all updated ingredients
    if (this.config.cacheEnabled) {
      await this.invalidateIngredientCache();
    }

    return response;
  }

  /**
   * Batch delete ingredients
   */
  async batchDeleteIngredients(
    ids: string[],
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<void>> {
    const response = await this.apiClient.post<void>(
      `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/batch-delete`,
      { ids },
      options
    );

    // Invalidate cache for all deleted ingredients
    if (this.config.cacheEnabled) {
      await this.invalidateIngredientCache();
    }

    return response;
  }

  /**
   * Get ingredient analytics and statistics
   */
  async getIngredientAnalytics(
    ingredientId: string,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<any>> {
    const cacheKey = `analytics:${ingredientId}`;
    
    if (this.config.cacheEnabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<any>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    let response: ApiSuccessResponse<any>;

    if (this.config.useMockData) {
      response = await this.mockDataService.getIngredientAnalytics(ingredientId);
    } else {
      response = await this.apiClient.get<any>(
        `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/${ingredientId}/analytics`,
        options
      );
    }

    if (this.config.cacheEnabled) {
      await this.cacheService.set(cacheKey, response, this.config.cacheTTL);
    }

    return response;
  }

  /**
   * Export ingredients data
   */
  async exportIngredients(
    criteria: IngredientSearchCriteria,
    format: 'csv' | 'xlsx' | 'json' = 'json',
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<Blob>> {
    const params = {
      ...this.buildSearchParams(criteria),
      format
    };

    return await this.apiClient.get<Blob>(
      `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/export`,
      { ...options, params, responseType: 'blob' }
    );
  }

  /**
   * Import ingredients data
   */
  async importIngredients(
    file: File,
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<{ imported: number; errors: any[] }>> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.apiClient.post<{ imported: number; errors: any[] }>(
      `${API_CONSTANTS.ENDPOINTS.INGREDIENTS}/import`,
      formData,
      { ...options, headers: { 'Content-Type': 'multipart/form-data' } }
    );

    // Invalidate cache after import
    if (this.config.cacheEnabled) {
      await this.invalidateIngredientCache();
    }

    return response;
  }

  /**
   * Build search parameters from criteria
   */
  private buildSearchParams(criteria: IngredientSearchCriteria): Record<string, any> {
    const params: Record<string, any> = {};

    if (criteria.query) params.q = criteria.query;
    if (criteria.categories?.length) params.categories = criteria.categories.join(',');
    if (criteria.suppliers?.length) params.suppliers = criteria.suppliers.join(',');
    if (criteria.applications?.length) params.applications = criteria.applications.join(',');
    if (criteria.olfactoryFamilies?.length) params.olfactory_families = criteria.olfactoryFamilies.join(',');
    if (criteria.priceRange) {
      params.price_min = criteria.priceRange.min;
      params.price_max = criteria.priceRange.max;
      params.currency = criteria.priceRange.currency;
    }
    if (criteria.availability?.length) params.availability = criteria.availability.join(',');
    if (criteria.qualityGrade?.length) params.quality_grade = criteria.qualityGrade.join(',');
    if (criteria.regulatoryStatus?.length) params.regulatory_status = criteria.regulatoryStatus.join(',');
    if (criteria.tags?.length) params.tags = criteria.tags.join(',');
    if (criteria.sortBy) params.sort_by = criteria.sortBy;
    if (criteria.sortOrder) params.sort_order = criteria.sortOrder;
    if (criteria.limit) params.limit = criteria.limit;
    if (criteria.offset) params.offset = criteria.offset;

    return params;
  }

  /**
   * Invalidate ingredient-related cache entries
   */
  private async invalidateIngredientCache(ingredientId?: string): Promise<void> {
    if (!this.config.cacheEnabled) return;

    const patterns = [
      'ingredients:*',
      'search:*',
      'ingredient-categories',
      'sub-ingredients:*',
      'ingredient-batches:*',
      'ingredient-usage:*',
      'compare:*',
      'analytics:*'
    ];

    if (ingredientId) {
      patterns.push(`ingredient:${ingredientId}`);
    }

    for (const pattern of patterns) {
      await this.cacheService.deletePattern(pattern);
    }
  }

  /**
   * Clear all ingredient cache
   */
  async clearCache(): Promise<void> {
    if (this.config.cacheEnabled) {
      await this.invalidateIngredientCache();
    }
  }

  /**
   * Update service configuration
   */
  updateConfig(config: Partial<IngredientServiceConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get service configuration
   */
  getConfig(): IngredientServiceConfig {
    return { ...this.config };
  }
}

// Export service instance factory
export const createIngredientService = (config?: IngredientServiceConfig): IngredientService => {
  return new IngredientService(config);
};

// Export default service instance
export const ingredientService = new IngredientService();
