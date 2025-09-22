/**
 * API Client Service
 * 
 * This service provides HTTP methods, request/response interceptors, caching,
 * error handling, and retry logic. It serves as the foundation for all API
 * communications and can be configured for both development and production environments.
 */

import { 
  HttpMethod,
  HttpStatusCode,
  ApiSuccessResponse,
  ApiErrorResponse,
  ApiRequestConfig,
  ApiRequestOptions,
  ApiClientConfig,
  ApiInterceptor,
  ApiCacheEntry,
  ApiService,
  ApiError,
  ApiMeta
} from '../models/api';
import { CacheService } from './cacheService';
import { API_CONSTANTS, ERROR_CONSTANTS } from '../constants';

export interface ApiClientOptions {
  baseURL?: string;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  defaultHeaders?: Record<string, string>;
  cacheEnabled?: boolean;
  cacheTTL?: number;
  cacheService?: CacheService;
}

export class ApiClient implements ApiService {
  private config: ApiClientConfig;
  private cacheService: CacheService;
  private requestQueue: Map<string, Promise<any>> = new Map();

  constructor(options: ApiClientOptions = {}) {
    this.config = {
      baseURL: options.baseURL || API_CONSTANTS.BASE_URL,
      timeout: options.timeout || API_CONSTANTS.TIMEOUT,
      retries: options.retries || API_CONSTANTS.RETRY_ATTEMPTS,
      retryDelay: options.retryDelay || API_CONSTANTS.RETRY_DELAY,
      defaultHeaders: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.defaultHeaders
      },
      interceptors: {
        request: [],
        response: []
      },
      cache: {
        enabled: options.cacheEnabled ?? true,
        ttl: options.cacheTTL || 5 * 60 * 1000, // 5 minutes
        maxSize: 1000
      }
    };

    this.cacheService = options.cacheService || new CacheService();
    this.setupDefaultInterceptors();
  }

  /**
   * GET request
   */
  async get<T>(
    url: string, 
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>({
      method: 'GET',
      url: this.buildUrl(url),
      ...options
    });
  }

  /**
   * POST request
   */
  async post<T>(
    url: string, 
    data?: any, 
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>({
      method: 'POST',
      url: this.buildUrl(url),
      data,
      ...options
    });
  }

  /**
   * PUT request
   */
  async put<T>(
    url: string, 
    data?: any, 
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>({
      method: 'PUT',
      url: this.buildUrl(url),
      data,
      ...options
    });
  }

  /**
   * PATCH request
   */
  async patch<T>(
    url: string, 
    data?: any, 
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>({
      method: 'PATCH',
      url: this.buildUrl(url),
      data,
      ...options
    });
  }

  /**
   * DELETE request
   */
  async delete<T>(
    url: string, 
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>({
      method: 'DELETE',
      url: this.buildUrl(url),
      ...options
    });
  }

  /**
   * HEAD request
   */
  async head<T>(
    url: string, 
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>({
      method: 'HEAD',
      url: this.buildUrl(url),
      ...options
    });
  }

  /**
   * OPTIONS request
   */
  async options<T>(
    url: string, 
    options: ApiRequestOptions = {}
  ): Promise<ApiSuccessResponse<T>> {
    return this.request<T>({
      method: 'OPTIONS',
      url: this.buildUrl(url),
      ...options
    });
  }

  /**
   * Main request method with retry logic and error handling
   */
  private async request<T>(config: ApiRequestConfig): Promise<ApiSuccessResponse<T>> {
    const requestId = this.generateRequestId();
    const cacheKey = this.generateCacheKey(config);
    
    // Check cache for GET requests
    if (config.method === 'GET' && config.cache !== false && this.config.cache.enabled) {
      const cached = await this.cacheService.get<ApiSuccessResponse<T>>(cacheKey);
      if (cached) {
        return cached;
      }
    }

    // Check for duplicate requests
    if (this.requestQueue.has(cacheKey)) {
      return this.requestQueue.get(cacheKey)!;
    }

    const requestPromise = this.executeRequest<T>(config, requestId, cacheKey);
    this.requestQueue.set(cacheKey, requestPromise);

    try {
      const response = await requestPromise;
      return response;
    } finally {
      this.requestQueue.delete(cacheKey);
    }
  }

  /**
   * Execute the actual HTTP request with retry logic
   */
  private async executeRequest<T>(
    config: ApiRequestConfig,
    requestId: string,
    cacheKey: string
  ): Promise<ApiSuccessResponse<T>> {
    let lastError: Error | null = null;
    let attempt = 0;

    while (attempt <= this.config.retries) {
      try {
        // Apply request interceptors
        const processedConfig = await this.applyRequestInterceptors(config);
        
        // Make the HTTP request
        const response = await this.makeHttpRequest<T>(processedConfig, requestId);
        
        // Apply response interceptors
        const processedResponse = await this.applyResponseInterceptors(response);
        
        // Cache successful GET responses
        if (config.method === 'GET' && config.cache !== false && this.config.cache.enabled) {
          const ttl = config.cacheTTL || this.config.cache.ttl;
          await this.cacheService.set(cacheKey, processedResponse, ttl);
        }
        
        return processedResponse;
      } catch (error) {
        lastError = error as Error;
        attempt++;
        
        if (attempt <= this.config.retries) {
          const delay = this.config.retryDelay * Math.pow(2, attempt - 1); // Exponential backoff
          await this.sleep(delay);
        }
      }
    }

    throw this.createApiError(lastError!, requestId);
  }

  /**
   * Make the actual HTTP request using fetch
   */
  private async makeHttpRequest<T>(
    config: ApiRequestConfig,
    requestId: string
  ): Promise<ApiSuccessResponse<T>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), config.timeout || this.config.timeout);

    try {
      const requestInit: RequestInit = {
        method: config.method,
        headers: {
          ...this.config.defaultHeaders,
          ...config.headers,
          'X-Request-ID': requestId
        },
        signal: config.signal || controller.signal
      };

      if (config.data && config.method !== 'GET') {
        if (config.data instanceof FormData) {
          requestInit.body = config.data;
          // Remove Content-Type header for FormData to let browser set it
          delete (requestInit.headers as any)['Content-Type'];
        } else {
          requestInit.body = JSON.stringify(config.data);
        }
      }

      const url = this.buildRequestUrl(config);
      const response = await fetch(url, requestInit);
      
      clearTimeout(timeoutId);

      const responseData = await this.parseResponse<T>(response);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return {
        success: true,
        status: 'success',
        data: responseData,
        meta: {
          requestId,
          processingTime: Date.now() - parseInt(requestId),
          version: '1.0.0',
          environment: process.env.NODE_ENV || 'development'
        },
        timestamp: new Date()
      };
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  /**
   * Parse response based on content type
   */
  private async parseResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('content-type') || '';
    
    if (contentType.includes('application/json')) {
      return await response.json();
    } else if (contentType.includes('text/')) {
      return await response.text() as unknown as T;
    } else if (contentType.includes('application/octet-stream') || contentType.includes('application/pdf')) {
      return await response.blob() as unknown as T;
    } else {
      return await response.text() as unknown as T;
    }
  }

  /**
   * Build request URL with query parameters
   */
  private buildRequestUrl(config: ApiRequestConfig): string {
    const url = new URL(config.url, this.config.baseURL);
    
    if (config.params) {
      Object.entries(config.params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            value.forEach(v => url.searchParams.append(key, String(v)));
          } else {
            url.searchParams.set(key, String(value));
          }
        }
      });
    }
    
    return url.toString();
  }

  /**
   * Apply request interceptors
   */
  private async applyRequestInterceptors(config: ApiRequestConfig): Promise<ApiRequestConfig> {
    let processedConfig = config;
    
    for (const interceptor of this.config.interceptors.request) {
      if (interceptor.request) {
        processedConfig = await interceptor.request(processedConfig);
      }
    }
    
    return processedConfig;
  }

  /**
   * Apply response interceptors
   */
  private async applyResponseInterceptors<T>(response: ApiSuccessResponse<T>): Promise<ApiSuccessResponse<T>> {
    let processedResponse = response;
    
    for (const interceptor of this.config.interceptors.response) {
      if (interceptor.response) {
        processedResponse = await interceptor.response(processedResponse);
      }
    }
    
    return processedResponse;
  }

  /**
   * Create API error from generic error
   */
  private createApiError(error: Error, requestId: string): ApiErrorResponse {
    const apiError: ApiError = {
      code: this.getErrorCode(error),
      message: error.message,
      stack: error.stack
    };

    return {
      success: false,
      status: 'error',
      data: null,
      errors: [apiError],
      meta: {
        requestId,
        processingTime: Date.now() - parseInt(requestId),
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development'
      },
      timestamp: new Date()
    };
  }

  /**
   * Get error code from error type
   */
  private getErrorCode(error: Error): string {
    if (error.name === 'AbortError') {
      return ERROR_CONSTANTS.CODES.TIMEOUT_ERROR;
    } else if (error.message.includes('fetch')) {
      return ERROR_CONSTANTS.CODES.NETWORK_ERROR;
    } else if (error.message.includes('HTTP 401')) {
      return ERROR_CONSTANTS.CODES.AUTHENTICATION_ERROR;
    } else if (error.message.includes('HTTP 403')) {
      return ERROR_CONSTANTS.CODES.AUTHORIZATION_ERROR;
    } else if (error.message.includes('HTTP 404')) {
      return ERROR_CONSTANTS.CODES.NOT_FOUND_ERROR;
    } else if (error.message.includes('HTTP 5')) {
      return ERROR_CONSTANTS.CODES.SERVER_ERROR;
    } else {
      return ERROR_CONSTANTS.CODES.UNKNOWN_ERROR;
    }
  }

  /**
   * Build full URL from path
   */
  private buildUrl(path: string): string {
    if (path.startsWith('http')) {
      return path;
    }
    return `${this.config.baseURL}${path.startsWith('/') ? path : `/${path}`}`;
  }

  /**
   * Generate cache key for request
   */
  private generateCacheKey(config: ApiRequestConfig): string {
    const keyObj = {
      method: config.method,
      url: config.url,
      params: config.params || {},
      data: config.method === 'GET' ? undefined : config.data || {},
    };
    return this.hashKey(keyObj);
  }

  /**
   * Hash key using portable hash function
   */
  private hashKey(obj: unknown): string {
    const json = JSON.stringify(obj);
    
    // Use crypto.subtle in browsers, fallback to simple hash
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      // Browser environment with crypto.subtle - use synchronous fallback for now
      // Note: crypto.subtle.digest is async, but we need sync for cache key generation
      return this.simpleHash(json);
    } else if (typeof require !== 'undefined') {
      // Node.js environment
      try {
        const crypto = require('crypto');
        return crypto.createHash('sha256').update(json).digest('hex');
      } catch {
        return this.simpleHash(json);
      }
    } else {
      // Fallback to simple hash
      return this.simpleHash(json);
    }
  }

  /**
   * Simple hash function fallback
   */
  private simpleHash(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return Math.abs(hash).toString(16);
  }

  /**
   * Generate unique request ID
   */
  private generateRequestId(): string {
    return Date.now().toString();
  }

  /**
   * Sleep utility for retry delays
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Add request interceptor
   */
  addRequestInterceptor(interceptor: ApiInterceptor): void {
    this.config.interceptors.request.push(interceptor);
  }

  /**
   * Add response interceptor
   */
  addResponseInterceptor(interceptor: ApiInterceptor): void {
    this.config.interceptors.response.push(interceptor);
  }

  /**
   * Remove interceptor by name
   */
  removeInterceptor(name: string): void {
    this.config.interceptors.request = this.config.interceptors.request.filter(i => i.name !== name);
    this.config.interceptors.response = this.config.interceptors.response.filter(i => i.name !== name);
  }

  /**
   * Update client configuration
   */
  updateConfig(config: Partial<ApiClientConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get current configuration
   */
  getConfig(): ApiClientConfig {
    return { ...this.config };
  }

  /**
   * Clear all cache
   */
  async clearCache(): Promise<void> {
    await this.cacheService.clear();
  }

  /**
   * Setup default interceptors
   */
  private setupDefaultInterceptors(): void {
    // Request logging interceptor
    this.addRequestInterceptor({
      name: 'logging',
      request: async (config) => {
        if (process.env.NODE_ENV === 'development') {
          console.log(`[API Request] ${config.method} ${config.url}`, {
            params: config.params,
            data: config.data
          });
        }
        return config;
      }
    });

    // Response logging interceptor
    this.addResponseInterceptor({
      name: 'response-logging',
      response: async (response) => {
        if (process.env.NODE_ENV === 'development') {
          console.log('[API Response]', response);
        }
        return response;
      }
    });

    // Error logging interceptor
    this.addResponseInterceptor({
      name: 'error-logging',
      error: async (error) => {
        if (process.env.NODE_ENV === 'development') {
          console.error('[API Error]', error);
        }
        return error;
      }
    });
  }
}

// Export client instance factory
export const createApiClient = (options?: ApiClientOptions): ApiClient => {
  return new ApiClient(options);
};

// Export default client instance
export const apiClient = new ApiClient();
