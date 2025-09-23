/**
 * API Utilities
 * 
 * This file contains API utilities for request/response handling, URL building,
 * parameter serialization, and API-specific helper functions.
 */

import { 
  HttpMethod, 
  HttpStatusCode, 
  ApiRequestConfig, 
  ApiRequestOptions, 
  ApiSuccessResponse, 
  ApiErrorResponse, 
  ApiPagination,
  ApiRateLimit,
  ApiError
} from '../models/api';
import { API_CONSTANTS, ERROR_CONSTANTS } from '../constants';

export interface ApiUtilsConfig {
  baseURL: string;
  timeout: number;
  retries: number;
  retryDelay: number;
  defaultHeaders: Record<string, string>;
  enableLogging: boolean;
  enableMetrics: boolean;
}

export interface RequestMetrics {
  startTime: number;
  endTime?: number;
  duration?: number;
  statusCode?: HttpStatusCode;
  success?: boolean;
  error?: string;
  retryCount?: number;
}

export interface ApiUtilsOptions {
  baseURL?: string;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  defaultHeaders?: Record<string, string>;
  enableLogging?: boolean;
  enableMetrics?: boolean;
}

export class ApiUtils {
  private config: ApiUtilsConfig;
  private metrics: Map<string, RequestMetrics> = new Map();

  constructor(options: ApiUtilsOptions = {}) {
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
      enableLogging: options.enableLogging ?? process.env.NODE_ENV === 'development',
      enableMetrics: options.enableMetrics ?? true,
      ...options
    };
  }

  /**
   * Build URL with query parameters
   */
  buildUrl(path: string, params?: Record<string, any>): string {
    const url = new URL(path, this.config.baseURL);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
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
   * Serialize query parameters
   */
  serializeParams(params: Record<string, any>): string {
    const searchParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(v => searchParams.append(key, String(v)));
        } else {
          searchParams.set(key, String(value));
        }
      }
    });
    
    return searchParams.toString();
  }

  /**
   * Parse query parameters from URL
   */
  parseParams(url: string): Record<string, any> {
    const urlObj = new URL(url);
    const params: Record<string, any> = {};
    
    urlObj.searchParams.forEach((value, key) => {
      if (params[key]) {
        if (Array.isArray(params[key])) {
          params[key].push(value);
        } else {
          params[key] = [params[key], value];
        }
      } else {
        params[key] = value;
      }
    });
    
    return params;
  }

  /**
   * Create request configuration
   */
  createRequestConfig(
    method: HttpMethod,
    url: string,
    options: ApiRequestOptions = {}
  ): ApiRequestConfig {
    return {
      method,
      url: this.buildUrl(url),
      headers: {
        ...this.config.defaultHeaders,
        ...options.headers
      },
      params: options.params,
      data: options.data,
      timeout: options.timeout || this.config.timeout,
      retries: options.retries || this.config.retries,
      retryDelay: options.retryDelay || this.config.retryDelay,
      cache: options.cache,
      cacheTTL: options.cacheTTL,
      signal: options.signal
    };
  }

  /**
   * Create success response
   */
  createSuccessResponse<T>(
    data: T,
    meta?: any,
    requestId?: string
  ): ApiSuccessResponse<T> {
    return {
      success: true,
      status: 'success',
      data,
      meta: {
        requestId,
        processingTime: Date.now(),
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        ...meta
      },
      timestamp: new Date()
    };
  }

  /**
   * Create error response
   */
  createErrorResponse(
    error: ApiError | string,
    statusCode: HttpStatusCode = 500,
    requestId?: string
  ): ApiErrorResponse {
    const apiError: ApiError = typeof error === 'string' 
      ? {
          code: ERROR_CONSTANTS.CODES.UNKNOWN_ERROR,
          message: error
        }
      : error;

    return {
      success: false,
      status: 'error',
      data: null,
      errors: [apiError],
      meta: {
        requestId,
        processingTime: Date.now(),
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        statusCode
      },
      timestamp: new Date()
    };
  }

  /**
   * Create paginated response
   */
  createPaginatedResponse<T>(
    data: T[],
    pagination: ApiPagination,
    meta?: any,
    requestId?: string
  ): ApiSuccessResponse<T[]> {
    return {
      success: true,
      status: 'success',
      data,
      meta: {
        pagination,
        requestId,
        processingTime: Date.now(),
        version: '1.0.0',
        environment: process.env.NODE_ENV || 'development',
        ...meta
      },
      timestamp: new Date()
    };
  }

  /**
   * Create pagination metadata
   */
  createPagination(
    page: number,
    pageSize: number,
    totalItems: number
  ): ApiPagination {
    const totalPages = Math.ceil(totalItems / pageSize);
    
    return {
      page,
      pageSize,
      totalItems,
      totalPages,
      hasNext: page < totalPages,
      hasPrevious: page > 1,
      nextPage: page < totalPages ? page + 1 : undefined,
      previousPage: page > 1 ? page - 1 : undefined
    };
  }

  /**
   * Create rate limit metadata
   */
  createRateLimit(
    limit: number,
    remaining: number,
    resetTime: Date
  ): ApiRateLimit {
    return {
      limit,
      remaining,
      resetTime,
      retryAfter: remaining === 0 ? Math.ceil((resetTime.getTime() - Date.now()) / 1000) : undefined
    };
  }

  /**
   * Validate request configuration
   */
  validateRequestConfig(config: ApiRequestConfig): ValidationResult {
    const errors: string[] = [];

    // Validate method
    if (!config.method || !['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'].includes(config.method)) {
      errors.push('Invalid HTTP method');
    }

    // Validate URL
    if (!config.url) {
      errors.push('URL is required');
    } else {
      try {
        new URL(config.url);
      } catch {
        errors.push('Invalid URL format');
      }
    }

    // Validate timeout
    if (config.timeout && (typeof config.timeout !== 'number' || config.timeout <= 0)) {
      errors.push('Timeout must be a positive number');
    }

    // Validate retries
    if (config.retries && (typeof config.retries !== 'number' || config.retries < 0)) {
      errors.push('Retries must be a non-negative number');
    }

    // Validate retry delay
    if (config.retryDelay && (typeof config.retryDelay !== 'number' || config.retryDelay <= 0)) {
      errors.push('Retry delay must be a positive number');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Validate response
   */
  validateResponse(response: any): ValidationResult {
    const errors: string[] = [];

    // Check if response is an object
    if (typeof response !== 'object' || response === null) {
      errors.push('Response must be an object');
      return { isValid: false, errors };
    }

    // Check required fields
    if (typeof response.success !== 'boolean') {
      errors.push('Response must have a success field');
    }

    if (!response.status || !['success', 'error', 'warning', 'info'].includes(response.status)) {
      errors.push('Response must have a valid status field');
    }

    if (!response.timestamp) {
      errors.push('Response must have a timestamp field');
    }

    // Validate timestamp
    if (response.timestamp && !this.isValidDate(response.timestamp)) {
      errors.push('Timestamp must be a valid date');
    }

    // Validate success response
    if (response.success === true) {
      if (response.data === undefined) {
        errors.push('Success response must have data field');
      }
    }

    // Validate error response
    if (response.success === false) {
      if (!response.errors || !Array.isArray(response.errors)) {
        errors.push('Error response must have errors field');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Handle API errors
   */
  handleApiError(error: any, requestId?: string): ApiErrorResponse {
    let apiError: ApiError;

    if (error.name === 'AbortError') {
      apiError = {
        code: ERROR_CONSTANTS.CODES.TIMEOUT_ERROR,
        message: 'Request was aborted',
        details: { requestId }
      };
    } else if (error.message?.includes('fetch')) {
      apiError = {
        code: ERROR_CONSTANTS.CODES.NETWORK_ERROR,
        message: 'Network request failed',
        details: { requestId, originalError: error.message }
      };
    } else if (error.status === 401) {
      apiError = {
        code: ERROR_CONSTANTS.CODES.AUTHENTICATION_ERROR,
        message: 'Authentication required',
        details: { requestId }
      };
    } else if (error.status === 403) {
      apiError = {
        code: ERROR_CONSTANTS.CODES.AUTHORIZATION_ERROR,
        message: 'Insufficient permissions',
        details: { requestId }
      };
    } else if (error.status === 404) {
      apiError = {
        code: ERROR_CONSTANTS.CODES.NOT_FOUND_ERROR,
        message: 'Resource not found',
        details: { requestId }
      };
    } else if (error.status >= 500) {
      apiError = {
        code: ERROR_CONSTANTS.CODES.SERVER_ERROR,
        message: 'Internal server error',
        details: { requestId }
      };
    } else {
      apiError = {
        code: ERROR_CONSTANTS.CODES.UNKNOWN_ERROR,
        message: error.message || 'An unknown error occurred',
        details: { requestId }
      };
    }

    return this.createErrorResponse(apiError, error.status, requestId);
  }

  /**
   * Retry request with exponential backoff
   */
  async retryRequest<T>(
    requestFn: () => Promise<T>,
    maxRetries: number = this.config.retries,
    baseDelay: number = this.config.retryDelay
  ): Promise<T> {
    let lastError: any;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await requestFn();
      } catch (error) {
        lastError = error;
        
        if (attempt === maxRetries) {
          break;
        }

        // Don't retry on certain errors
        if (this.shouldNotRetry(error)) {
          break;
        }

        // Calculate delay with exponential backoff
        const delay = baseDelay * Math.pow(2, attempt);
        await this.sleep(delay);
      }
    }

    throw lastError;
  }

  /**
   * Debounce function calls
   */
  debounce<T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let timeoutId: NodeJS.Timeout;

    return (...args: Parameters<T>) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func(...args), delay);
    };
  }

  /**
   * Throttle function calls
   */
  throttle<T extends (...args: any[]) => any>(
    func: T,
    delay: number
  ): (...args: Parameters<T>) => void {
    let lastCall = 0;

    return (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        func(...args);
      }
    };
  }

  /**
   * Start request metrics tracking
   */
  startMetrics(requestId: string): void {
    if (!this.config.enableMetrics) return;

    this.metrics.set(requestId, {
      startTime: Date.now(),
      retryCount: 0
    });
  }

  /**
   * End request metrics tracking
   */
  endMetrics(requestId: string, success: boolean, statusCode?: HttpStatusCode, error?: string): void {
    if (!this.config.enableMetrics) return;

    const metric = this.metrics.get(requestId);
    if (metric) {
      metric.endTime = Date.now();
      metric.duration = metric.endTime - metric.startTime;
      metric.success = success;
      metric.statusCode = statusCode;
      metric.error = error;

      this.metrics.set(requestId, metric);
    }
  }

  /**
   * Get request metrics
   */
  getMetrics(requestId: string): RequestMetrics | undefined {
    return this.metrics.get(requestId);
  }

  /**
   * Clear metrics
   */
  clearMetrics(): void {
    this.metrics.clear();
  }

  /**
   * Get all metrics
   */
  getAllMetrics(): Map<string, RequestMetrics> {
    return new Map(this.metrics);
  }

  /**
   * Log API request
   */
  logRequest(config: ApiRequestConfig, requestId: string): void {
    if (!this.config.enableLogging) return;

    console.log(`[API Request] ${requestId}`, {
      method: config.method,
      url: config.url,
      headers: config.headers,
      params: config.params,
      data: config.data
    });
  }

  /**
   * Log API response
   */
  logResponse(response: any, requestId: string, duration: number): void {
    if (!this.config.enableLogging) return;

    console.log(`[API Response] ${requestId}`, {
      success: response.success,
      status: response.status,
      duration: `${duration}ms`,
      data: response.data,
      errors: response.errors
    });
  }

  /**
   * Log API error
   */
  logError(error: any, requestId: string): void {
    if (!this.config.enableLogging) return;

    console.error(`[API Error] ${requestId}`, {
      error: error.message,
      stack: error.stack,
      status: error.status
    });
  }

  /**
   * Generate request ID
   */
  generateRequestId(): string {
    return `req-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Check if request should be retried
   */
  private shouldNotRetry(error: any): boolean {
    // Don't retry on client errors (4xx) except 429 (rate limit)
    if (error.status >= 400 && error.status < 500 && error.status !== 429) {
      return true;
    }

    // Don't retry on certain error types
    if (error.name === 'AbortError') {
      return true;
    }

    return false;
  }

  /**
   * Sleep utility
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Check if value is a valid date
   */
  private isValidDate(date: any): boolean {
    if (date instanceof Date) {
      return !isNaN(date.getTime());
    }
    
    if (typeof date === 'string') {
      const parsed = new Date(date);
      return !isNaN(parsed.getTime());
    }
    
    return false;
  }

  /**
   * Update configuration
   */
  updateConfig(config: Partial<ApiUtilsConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Get configuration
   */
  getConfig(): ApiUtilsConfig {
    return { ...this.config };
  }
}

// Export utility functions
export const createApiUtils = (options?: ApiUtilsOptions): ApiUtils => {
  return new ApiUtils(options);
};

// Export default instance
export const apiUtils = new ApiUtils();

// Export utility functions
export const buildUrl = (path: string, params?: Record<string, any>): string => {
  return apiUtils.buildUrl(path, params);
};

export const serializeParams = (params: Record<string, any>): string => {
  return apiUtils.serializeParams(params);
};

export const parseParams = (url: string): Record<string, any> => {
  return apiUtils.parseParams(url);
};

export const createRequestConfig = (
  method: HttpMethod,
  url: string,
  options?: ApiRequestOptions
): ApiRequestConfig => {
  return apiUtils.createRequestConfig(method, url, options);
};

export const createSuccessResponse = <T>(
  data: T,
  meta?: any,
  requestId?: string
): ApiSuccessResponse<T> => {
  return apiUtils.createSuccessResponse(data, meta, requestId);
};

export const createErrorResponse = (
  error: ApiError | string,
  statusCode?: HttpStatusCode,
  requestId?: string
): ApiErrorResponse => {
  return apiUtils.createErrorResponse(error, statusCode, requestId);
};

export const createPaginatedResponse = <T>(
  data: T[],
  pagination: ApiPagination,
  meta?: any,
  requestId?: string
): ApiSuccessResponse<T[]> => {
  return apiUtils.createPaginatedResponse(data, pagination, meta, requestId);
};

export const createPagination = (
  page: number,
  pageSize: number,
  totalItems: number
): ApiPagination => {
  return apiUtils.createPagination(page, pageSize, totalItems);
};

export const createRateLimit = (
  limit: number,
  remaining: number,
  resetTime: Date
): ApiRateLimit => {
  return apiUtils.createRateLimit(limit, remaining, resetTime);
};

export const generateRequestId = (): string => {
  return apiUtils.generateRequestId();
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void => {
  return apiUtils.debounce(func, delay);
};

export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void => {
  return apiUtils.throttle(func, delay);
};

// Export types
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}


