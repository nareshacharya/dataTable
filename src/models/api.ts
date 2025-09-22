/**
 * API Models
 * 
 * This file defines API models for request/response types, error handling,
 * and data service interfaces. It extends the existing API types in types/index.ts
 * with more comprehensive models.
 */

// HTTP methods
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD' | 'OPTIONS';

// HTTP status codes
export type HttpStatusCode = 
  | 200 | 201 | 202 | 204
  | 400 | 401 | 403 | 404 | 409 | 422 | 429
  | 500 | 502 | 503 | 504;

// API response status
export type ApiResponseStatus = 'success' | 'error' | 'warning' | 'info';

// Base API response
export interface BaseApiResponse<T = any> {
  success: boolean;
  status: ApiResponseStatus;
  message?: string;
  data?: T;
  errors?: ApiError[];
  warnings?: ApiWarning[];
  meta?: ApiMeta;
  timestamp: Date;
  requestId?: string;
}

// API error
export interface ApiError {
  code: string;
  message: string;
  field?: string;
  details?: Record<string, any>;
  stack?: string;
}

// API warning
export interface ApiWarning {
  code: string;
  message: string;
  field?: string;
  details?: Record<string, any>;
}

// API metadata
export interface ApiMeta {
  pagination?: ApiPagination;
  rateLimit?: ApiRateLimit;
  version?: string;
  environment?: string;
  serverTime?: Date;
  processingTime?: number;
  [key: string]: any;
}

// API pagination
export interface ApiPagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
  nextPage?: number;
  previousPage?: number;
}

// API rate limit
export interface ApiRateLimit {
  limit: number;
  remaining: number;
  resetTime: Date;
  retryAfter?: number;
}

// Success response
export interface ApiSuccessResponse<T = any> extends BaseApiResponse<T> {
  success: true;
  status: 'success';
  data: T;
}

// Error response
export interface ApiErrorResponse extends BaseApiResponse<null> {
  success: false;
  status: 'error';
  data: null;
  errors: ApiError[];
}

// Paginated response
export interface ApiPaginatedResponse<T = any> extends ApiSuccessResponse<T[]> {
  meta: ApiMeta & {
    pagination: ApiPagination;
  };
}

// API request configuration
export interface ApiRequestConfig {
  method: HttpMethod;
  url: string;
  headers?: Record<string, string>;
  params?: Record<string, any>;
  data?: any;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  cache?: boolean;
  cacheTTL?: number;
}

// API request options
export interface ApiRequestOptions {
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  cache?: boolean;
  cacheTTL?: number;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

// API client configuration
export interface ApiClientConfig {
  baseURL: string;
  timeout: number;
  retries: number;
  retryDelay: number;
  defaultHeaders: Record<string, string>;
  interceptors: {
    request: ApiInterceptor[];
    response: ApiInterceptor[];
  };
  cache: {
    enabled: boolean;
    ttl: number;
    maxSize: number;
  };
}

// API interceptor
export interface ApiInterceptor {
  name: string;
  request?: (config: ApiRequestConfig) => ApiRequestConfig | Promise<ApiRequestConfig>;
  response?: (response: BaseApiResponse) => BaseApiResponse | Promise<BaseApiResponse>;
  error?: (error: ApiError) => ApiError | Promise<ApiError>;
}

// API cache entry
export interface ApiCacheEntry<T = any> {
  key: string;
  data: T;
  timestamp: Date;
  ttl: number;
  hits: number;
}

// API service interface
export interface ApiService {
  get<T>(url: string, options?: ApiRequestOptions): Promise<ApiSuccessResponse<T>>;
  post<T>(url: string, data?: any, options?: ApiRequestOptions): Promise<ApiSuccessResponse<T>>;
  put<T>(url: string, data?: any, options?: ApiRequestOptions): Promise<ApiSuccessResponse<T>>;
  patch<T>(url: string, data?: any, options?: ApiRequestOptions): Promise<ApiSuccessResponse<T>>;
  delete<T>(url: string, options?: ApiRequestOptions): Promise<ApiSuccessResponse<T>>;
  head<T>(url: string, options?: ApiRequestOptions): Promise<ApiSuccessResponse<T>>;
  options<T>(url: string, options?: ApiRequestOptions): Promise<ApiSuccessResponse<T>>;
}

// API endpoint definition
export interface ApiEndpoint {
  method: HttpMethod;
  path: string;
  description?: string;
  parameters?: ApiParameter[];
  requestBody?: ApiRequestBody;
  responses: ApiResponseDefinition[];
  tags?: string[];
  deprecated?: boolean;
}

// API parameter
export interface ApiParameter {
  name: string;
  in: 'query' | 'path' | 'header' | 'cookie';
  required: boolean;
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  description?: string;
  example?: any;
  schema?: Record<string, any>;
}

// API request body
export interface ApiRequestBody {
  required: boolean;
  contentType: string;
  schema: Record<string, any>;
  description?: string;
  example?: any;
}

// API response definition
export interface ApiResponseDefinition {
  statusCode: HttpStatusCode;
  description: string;
  contentType: string;
  schema: Record<string, any>;
  example?: any;
}

// API documentation
export interface ApiDocumentation {
  title: string;
  version: string;
  description?: string;
  baseURL: string;
  endpoints: ApiEndpoint[];
  schemas: Record<string, any>;
  tags: Array<{
    name: string;
    description?: string;
  }>;
}

// API validation error
export interface ApiValidationError extends ApiError {
  code: 'VALIDATION_ERROR';
  field: string;
  value: any;
  constraint: string;
  message: string;
}

// API authentication
export interface ApiAuthentication {
  type: 'bearer' | 'basic' | 'api_key' | 'oauth2';
  token?: string;
  username?: string;
  password?: string;
  apiKey?: string;
  apiKeyHeader?: string;
  clientId?: string;
  clientSecret?: string;
  scope?: string[];
}

// API batch request
export interface ApiBatchRequest {
  requests: Array<{
    id: string;
    method: HttpMethod;
    url: string;
    headers?: Record<string, string>;
    data?: any;
  }>;
  parallel: boolean;
  failFast: boolean;
}

// API batch response
export interface ApiBatchResponse {
  responses: Array<{
    id: string;
    success: boolean;
    data?: any;
    error?: ApiError;
    statusCode: HttpStatusCode;
  }>;
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  processingTime: number;
}

// API webhook
export interface ApiWebhook {
  id: string;
  url: string;
  events: string[];
  secret?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastTriggeredAt?: Date;
  failureCount: number;
  maxFailures: number;
}

// API webhook payload
export interface ApiWebhookPayload {
  event: string;
  data: any;
  timestamp: Date;
  webhookId: string;
  signature?: string;
  retryCount?: number;
}

// API health check
export interface ApiHealthCheck {
  status: 'healthy' | 'unhealthy' | 'degraded';
  timestamp: Date;
  version: string;
  uptime: number;
  dependencies: Array<{
    name: string;
    status: 'healthy' | 'unhealthy';
    responseTime?: number;
    lastChecked: Date;
  }>;
  metrics: {
    requestsPerMinute: number;
    averageResponseTime: number;
    errorRate: number;
    memoryUsage: number;
    cpuUsage: number;
  };
}

// API metrics
export interface ApiMetrics {
  timestamp: Date;
  requests: {
    total: number;
    successful: number;
    failed: number;
    byMethod: Record<HttpMethod, number>;
    byEndpoint: Record<string, number>;
  };
  responseTime: {
    average: number;
    p50: number;
    p95: number;
    p99: number;
    max: number;
  };
  errors: {
    total: number;
    byType: Record<string, number>;
    byEndpoint: Record<string, number>;
  };
  cache: {
    hits: number;
    misses: number;
    hitRate: number;
    evictions: number;
  };
}

// API audit log
export interface ApiAuditLog {
  id: string;
  userId?: string;
  sessionId?: string;
  method: HttpMethod;
  url: string;
  statusCode: HttpStatusCode;
  requestBody?: any;
  responseBody?: any;
  requestHeaders?: Record<string, string>;
  responseHeaders?: Record<string, string>;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
  processingTime: number;
  error?: ApiError;
}

// API feature flag
export interface ApiFeatureFlag {
  name: string;
  enabled: boolean;
  description?: string;
  conditions?: Array<{
    field: string;
    operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than';
    value: any;
  }>;
  rolloutPercentage?: number;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

// API configuration
export interface ApiConfiguration {
  environment: 'development' | 'staging' | 'production';
  version: string;
  baseURL: string;
  timeout: number;
  retries: number;
  retryDelay: number;
  rateLimit: {
    enabled: boolean;
    requestsPerMinute: number;
    burstLimit: number;
  };
  authentication: ApiAuthentication;
  features: ApiFeatureFlag[];
  monitoring: {
    enabled: boolean;
    samplingRate: number;
    alertThresholds: {
      errorRate: number;
      responseTime: number;
      availability: number;
    };
  };
}

// Export all types
export type {
  HttpMethod,
  HttpStatusCode,
  ApiResponseStatus,
  BaseApiResponse,
  ApiError,
  ApiWarning,
  ApiMeta,
  ApiPagination,
  ApiRateLimit,
  ApiSuccessResponse,
  ApiErrorResponse,
  ApiPaginatedResponse,
  ApiRequestConfig,
  ApiRequestOptions,
  ApiClientConfig,
  ApiInterceptor,
  ApiCacheEntry,
  ApiService,
  ApiEndpoint,
  ApiParameter,
  ApiRequestBody,
  ApiResponseDefinition,
  ApiDocumentation,
  ApiValidationError,
  ApiAuthentication,
  ApiBatchRequest,
  ApiBatchResponse,
  ApiWebhook,
  ApiWebhookPayload,
  ApiHealthCheck,
  ApiMetrics,
  ApiAuditLog,
  ApiFeatureFlag,
  ApiConfiguration,
};
